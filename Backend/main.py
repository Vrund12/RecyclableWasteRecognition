# main.py
from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from starlette.websockets import WebSocketDisconnect
import base64, cv2, numpy as np, json, asyncio, time

app = FastAPI()

# Allow the React dev server (any origin) to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load your model once at startup
from model import load_model, predict
model = load_model()

last_processed = {}  # throttle per client

@app.websocket("/ws/detect")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    client_id = id(websocket)
    last_processed[client_id] = 0
    print(f"Client {client_id} connected")

    try:
        while True:
            data = await websocket.receive_text()

            # Throttle: process max 1 frame per 200ms
            now = time.time()
            if now - last_processed[client_id] < 0.2:
                continue
            last_processed[client_id] = now

            try:
                # Decode base64 frame
                img_bytes = base64.b64decode(data)
                np_arr = np.frombuffer(img_bytes, np.uint8)
                frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

                if frame is None:
                    continue  # skip undecodable frames silently

                # Run inference (offload to thread so WebSocket isn't blocked)
                result = await asyncio.get_event_loop().run_in_executor(
                    None, predict, model, frame
                )

                await websocket.send_text(json.dumps(result))

            except Exception as frame_err:
                # One bad frame should not kill the connection
                print(f"Frame error (client {client_id}): {frame_err}")
                continue

    except WebSocketDisconnect:
        print(f"Client {client_id} disconnected normally")
    except Exception as e:
        print(f"Unexpected error for client {client_id}: {e}")
    finally:
        last_processed.pop(client_id, None)