from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import cv2
import numpy as np
import base64
import os
import tempfile
from dotenv import load_dotenv

app = Flask(__name__)
CORS(app)

# OpenPoseの設定
# 注意: OpenPoseのパスは環境に応じて変更してください
OPENPOSE_PATH = os.getenv('OPENPOSE_PATH', '/path/to/openpose')

def process_video(video_path):
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    
    # 出力用の一時ファイルを作成
    temp_output = tempfile.NamedTemporaryFile(suffix='.mp4', delete=False)
    output_path = temp_output.name
    temp_output.close()
    
    # 出力ビデオの設定
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(output_path, fourcc, fps, 
                         (int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)),
                          int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))))
    
    frames_data = []
    frame_number = 0
    
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
            
        # ここでOpenPoseによる骨格解析を実装
        # 現在はダミーデータを返しています
        keypoints = [
            {'x': 100, 'y': 100, 'confidence': 0.9},
            {'x': 150, 'y': 150, 'confidence': 0.8},
        ]
        
        # キーポイントを描画
        for kp in keypoints:
            cv2.circle(frame, (int(kp['x']), int(kp['y'])), 5, (0, 255, 0), -1)
        
        out.write(frame)
        frames_data.append({
            'frame_number': frame_number,
            'keypoints': keypoints
        })
        frame_number += 1
    
    cap.release()
    out.release()
    
    return output_path, frames_data

@app.route('/api/analyze-video', methods=['POST'])
def analyze_video():
    try:
        if 'video' not in request.files:
            return jsonify({'error': 'No video file provided'}), 400
            
        video_file = request.files['video']
        temp_input = tempfile.NamedTemporaryFile(suffix='.mp4', delete=False)
        video_path = temp_input.name
        temp_input.close()
        
        video_file.save(video_path)
        
        output_path, frames_data = process_video(video_path)
        
        # 処理済み動画をBase64エンコード
        with open(output_path, 'rb') as f:
            video_data = f.read()
        video_base64 = base64.b64encode(video_data).decode('utf-8')
        
        # 一時ファイルを削除
        os.unlink(video_path)
        os.unlink(output_path)
        
        return jsonify({
            'video': f'data:video/mp4;base64,{video_base64}',
            'frames_data': frames_data
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze', methods=['POST'])
def analyze_pose():
    try:
        # 画像データをBase64からデコード
        image_data = request.json['image'].split(',')[1]
        image_bytes = base64.b64decode(image_data)
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # ここでOpenPoseによる骨格解析を実装
        # 現在はダミーデータを返しています
        dummy_keypoints = {
            'keypoints': [
                {'x': 100, 'y': 100, 'confidence': 0.9},
                {'x': 150, 'y': 150, 'confidence': 0.8},
            ]
        }

        return jsonify(dummy_keypoints)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000) 