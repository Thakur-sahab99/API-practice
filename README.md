# Webcam Streaming Application

This project is a simple web application that streams video from your webcam. It uses Node.js with Express to create a web server and the `node-webcam` library to capture and stream the video.

## Features

-   Live video streaming from your webcam.
-   Simple HTML frontend to display the stream.

## Prerequisites

-   Node.js and npm installed on your machine.
-   A webcam connected to your computer.

## Installation

1.  Clone the repository or download the source code.
2.  Navigate to the project directory in your terminal.
3.  Install the dependencies:

    ```bash
    npm install
    ```

## Usage

1.  Start the server:

    ```bash
    node index.js
    ```

2.  Open your web browser and go to `http://localhost:3000`.

You should see the live stream from your webcam on the page.

## Project Structure

-   `index.html`: The main HTML file that displays the webcam stream.
-   `index.js`: The core of the application. It sets up the Express server, handles webcam capture, and streams the video feed.
-   `package.json`: Contains project metadata and lists the dependencies.

## Dependencies

-   [Express](https://expressjs.com/): Fast, unopinionated, minimalist web framework for Node.js.
-   [node-webcam](https://www.npmjs.com/package/node-webcam): A library for capturing images from a webcam.
