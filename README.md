# Dysco

Occupational therapy web app for children with ADHD and dyspraxia.

- **Bubble game**: the child pops bubbles with their hands, detected by the webcam (MediaPipe), to work on fine motor skills.
- **Mime game**: the child reproduces a pose and is photographed, then the therapist rates the execution from 1 to 5.
- **Therapist area**: child profiles, programs and movements, game settings, statistics.

Team project.

## Team

<!-- TODO: team members and their roles -->

## Tech stack

Angular 17, Node.js / Express (JSON file storage), MediaPipe Hands, Chart.js, Playwright, Docker.

## Run with Docker

```bash
cd ops
./run.sh
```

Front-end: http://localhost:8080, API: http://localhost:8081.

## Run locally

In two terminals, with Node.js 20 or later:

```bash
cd backend && npm install && npm start
```

```bash
cd front-end && npm install && npm start
```

Then open http://localhost:4200.

## End-to-end tests

```bash
cd ops
./run-e2e.sh
```

The test strategy and the Docker documentation are in [full_time_deliverable.md](full_time_deliverable.md) (in French).

## Images and data

- The movement illustrations (`front-end/src/assets/exercices/mvt_1.jpg` to `mvt_42.jpg`) come from Tools to Grow OT and are not redistributed here. Without them, the mime game does not display the poses.
- The video `front-end/src/assets/mock-static.mp4`, which simulates the webcam in the bubble game test, is not published: you need to provide your own to run this local test.
- Profiles and photos created in the app stay in `backend/database`, which is ignored by Git.
