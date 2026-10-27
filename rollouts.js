/* Native simulator recordings; see rollout-sources.json. */
window.TRACEWAM_ROLLOUTS = {
  "libero": {
    "label": "LIBERO",
    "categories": [
      {
        "id": "spatial",
        "label": "Spatial",
        "clips": [
          {
            "instruction": "Pick up the black bowl between the plate and the ramekin and place it on the plate",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-spatial-01.mp4",
            "poster": "assets/images/libero-spatial-01.jpg"
          },
          {
            "instruction": "Pick up the black bowl from table center and place it on the plate",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-spatial-02.mp4",
            "poster": "assets/images/libero-spatial-02.jpg"
          }
        ]
      },
      {
        "id": "object",
        "label": "Object",
        "clips": [
          {
            "instruction": "Pick up the cream cheese and place it in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-object-01.mp4",
            "poster": "assets/images/libero-object-01.jpg"
          },
          {
            "instruction": "Pick up the bbq sauce and place it in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-object-02.mp4",
            "poster": "assets/images/libero-object-02.jpg"
          }
        ]
      },
      {
        "id": "goal",
        "label": "Goal",
        "clips": [
          {
            "instruction": "Put the bowl on the stove",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-goal-01.mp4",
            "poster": "assets/images/libero-goal-01.jpg"
          },
          {
            "instruction": "Put the wine bottle on top of the cabinet",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-goal-02.mp4",
            "poster": "assets/images/libero-goal-02.jpg"
          }
        ]
      },
      {
        "id": "long",
        "label": "Long horizon",
        "clips": [
          {
            "instruction": "Turn on the stove and put the moka pot on it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-long-01.mp4",
            "poster": "assets/images/libero-long-01.jpg"
          },
          {
            "instruction": "Put the black bowl in the bottom drawer of the cabinet and close it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/libero-long-02.mp4",
            "poster": "assets/images/libero-long-02.jpg"
          }
        ]
      }
    ]
  },
  "plus": {
    "label": "LIBERO-Plus",
    "categories": [
      {
        "id": "camera",
        "label": "Camera view",
        "clips": [
          {
            "instruction": "Put both moka pots on the stove",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-camera-01.mp4",
            "poster": "assets/images/plus-camera-01.jpg"
          },
          {
            "instruction": "Put the yellow and white mug in the microwave and close it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-camera-02.mp4",
            "poster": "assets/images/plus-camera-02.jpg"
          }
        ]
      },
      {
        "id": "lighting",
        "label": "Lighting",
        "clips": [
          {
            "instruction": "Turn on the stove and put the moka pot on it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-lighting-01.mp4",
            "poster": "assets/images/plus-lighting-01.jpg"
          },
          {
            "instruction": "Put the black bowl in the bottom drawer of the cabinet and close it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-lighting-02.mp4",
            "poster": "assets/images/plus-lighting-02.jpg"
          }
        ]
      },
      {
        "id": "background",
        "label": "Background",
        "clips": [
          {
            "instruction": "Put both moka pots on the stove",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-background-01.mp4",
            "poster": "assets/images/plus-background-01.jpg"
          },
          {
            "instruction": "Turn on the stove and put the moka pot on it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-background-02.mp4",
            "poster": "assets/images/plus-background-02.jpg"
          }
        ]
      },
      {
        "id": "layout",
        "label": "Object layout",
        "clips": [
          {
            "instruction": "Put the white mug on the plate and put the chocolate pudding to the right of the plate",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-layout-01-task2170.mp4",
            "poster": "assets/images/plus-layout-01-task2170.jpg"
          },
          {
            "instruction": "Put the black bowl in the bottom drawer of the cabinet and close it",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-layout-02.mp4",
            "poster": "assets/images/plus-layout-02.jpg"
          }
        ]
      },
      {
        "id": "initialization",
        "label": "Robot initialization",
        "clips": [
          {
            "instruction": "Put both the alphabet soup and the tomato sauce in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-initialization-01.mp4",
            "poster": "assets/images/plus-initialization-01.jpg"
          },
          {
            "instruction": "Put both the cream cheese box and the butter in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-initialization-02.mp4",
            "poster": "assets/images/plus-initialization-02.jpg"
          }
        ]
      },
      {
        "id": "noise",
        "label": "Sensor noise",
        "clips": [
          {
            "instruction": "Put both the alphabet soup and the tomato sauce in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-noise-01.mp4",
            "poster": "assets/images/plus-noise-01.jpg"
          },
          {
            "instruction": "Put both the cream cheese box and the butter in the basket",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-noise-02.mp4",
            "poster": "assets/images/plus-noise-02.jpg"
          }
        ],
        "note": "768 px scene render · Inset: the robot’s actual noisy 256 px observation"
      },
      {
        "id": "language",
        "label": "Language",
        "clips": [
          {
            "instruction": "Please make sure the basket contains both the alphabet soup and the tomato sauce",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-language-01.mp4",
            "poster": "assets/images/plus-language-01.jpg"
          },
          {
            "instruction": "Place both the letter soup and the marinara in the hamper",
            "detail": "Trace-WAM · Successful rollout",
            "video": "assets/videos/plus-language-02.mp4",
            "poster": "assets/images/plus-language-02.jpg"
          }
        ]
      }
    ]
  }
};
