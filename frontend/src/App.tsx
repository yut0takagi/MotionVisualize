import React, { useState, useRef } from 'react';
import { Box, Button, Container, Paper, Typography, Tabs, Tab } from '@mui/material';
import axios from 'axios';

interface Keypoint {
  x: number;
  y: number;
  confidence: number;
}

interface FrameData {
  frame_number: number;
  keypoints: Keypoint[];
}

function App() {
  const [image, setImage] = useState<string | null>(null);
  const [video, setVideo] = useState<string | null>(null);
  const [keypoints, setKeypoints] = useState<Keypoint[]>([]);
  const [framesData, setFramesData] = useState<FrameData[]>([]);
  const [currentTab, setCurrentTab] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImage(result);
        analyzePose(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append('video', file);

      try {
        const response = await axios.post('http://localhost:5000/api/analyze-video', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setVideo(response.data.video);
        setFramesData(response.data.frames_data);
      } catch (error) {
        console.error('Error analyzing video:', error);
      }
    }
  };

  const analyzePose = async (imageData: string) => {
    try {
      const response = await axios.post('http://localhost:5000/api/analyze', {
        image: imageData
      });
      setKeypoints(response.data.keypoints);
    } catch (error) {
      console.error('Error analyzing pose:', error);
    }
  };

  const drawKeypoints = (ctx: CanvasRenderingContext2D) => {
    if (!image) return;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      
      // キーポイントを描画
      keypoints.forEach((keypoint) => {
        ctx.beginPath();
        ctx.arc(keypoint.x, keypoint.y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = 'red';
        ctx.fill();
      });
    };
    img.src = image;
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          骨格解析アプリケーション
        </Typography>

        <Tabs value={currentTab} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="画像解析" />
          <Tab label="動画解析" />
        </Tabs>
        
        {currentTab === 0 && (
          <Paper sx={{ p: 2, mb: 2 }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
              ref={fileInputRef}
              aria-label="画像をアップロード"
            />
            <Button
              variant="contained"
              onClick={() => fileInputRef.current?.click()}
              sx={{ mr: 2 }}
            >
              画像をアップロード
            </Button>

            {image && (
              <Box sx={{ mt: 2 }}>
                <canvas
                  width={800}
                  height={600}
                  ref={(canvas) => {
                    if (canvas) {
                      const ctx = canvas.getContext('2d');
                      if (ctx) drawKeypoints(ctx);
                    }
                  }}
                  style={{ border: '1px solid #ccc' }}
                />
              </Box>
            )}
          </Paper>
        )}

        {currentTab === 1 && (
          <Paper sx={{ p: 2, mb: 2 }}>
            <input
              type="file"
              accept="video/mp4"
              onChange={handleVideoUpload}
              style={{ display: 'none' }}
              ref={fileInputRef}
              aria-label="動画をアップロード"
            />
            <Button
              variant="contained"
              onClick={() => fileInputRef.current?.click()}
              sx={{ mr: 2 }}
            >
              動画をアップロード
            </Button>

            {video && (
              <Box sx={{ mt: 2 }}>
                <video
                  ref={videoRef}
                  controls
                  width="100%"
                  style={{ maxWidth: '800px' }}
                >
                  <source src={video} type="video/mp4" />
                  お使いのブラウザは動画再生に対応していません。
                </video>
              </Box>
            )}
          </Paper>
        )}
      </Box>
    </Container>
  );
}

export default App;
