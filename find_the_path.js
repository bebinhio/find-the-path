const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Helper to generate random number between min and max
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Moves logic (up, down, left, right)
const moves = ['up', 'down', 'left', 'right'];

// Function to convert a local file path to a file URL for Puppeteer
const toFileUrl = (filePath) => {
    return `file://${encodeURI(path.resolve(filePath))}`;
  };

// Inline SVGs for arrows and object
const svgArrows = {
  up: `<div class="arrow up-arrow"><svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><style>.cls-1{fill:#f42f42;}</style></defs><path class="cls-1" d="M336.58,234.54c-8.07-2.58-15.08-1.46-23.47-.2q-10.28,1.54-20.58,3c-5.3.75-10.62,1.42-15.93,2.15,0-.09-.06-.19-.08-.28Q274.27,231,272,222.71c-2.77-10.22-5.62-20.43-8.45-30.64l-8.49-30.63c-3-10.66-5.13-21.89-10.43-31.66-2.4-4.43-10-2.89-11.87,1.33-4.38,10-6,21.2-8.12,31.88q-3.46,17.41-6.91,34.82-3.33,16.77-6.65,33.53c-1.1,5.51-2.55,11.24-3.63,17l-1.27.16c-7.75,1-15.54,1.38-23.29,2.35-4.49.56-8.87,1.71-13.31,2.57-3.89.75-9.16.24-12.38,2.81-3,2.42-4.9,7.71-2.24,11.19,6.45,8.42,14.27,15.95,21.44,23.78s14.09,15.65,20.94,23.64q10,11.65,19.61,23.61,5.09,6.33,10.07,12.75c3.22,4.16,6.15,9.22,10.16,12.6,5,4.21,13,13.87,19.42,6.21,8.17-9.77,15.23-20.61,22.7-30.91L301.13,309q10.89-15,21.8-30.08c7.41-10.23,15.82-20.33,22.08-31.3,3.88-6.79-1.8-10.82-7.73-12.87Z"/></svg></div>`,
  down: `<div class="arrow down-arrow"><svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><style>.cls-1{fill:#f42f42;}</style></defs><path class="cls-1" d="M336.58,234.54c-8.07-2.58-15.08-1.46-23.47-.2q-10.28,1.54-20.58,3c-5.3.75-10.62,1.42-15.93,2.15,0-.09-.06-.19-.08-.28Q274.27,231,272,222.71c-2.77-10.22-5.62-20.43-8.45-30.64l-8.49-30.63c-3-10.66-5.13-21.89-10.43-31.66-2.4-4.43-10-2.89-11.87,1.33-4.38,10-6,21.2-8.12,31.88q-3.46,17.41-6.91,34.82-3.33,16.77-6.65,33.53c-1.1,5.51-2.55,11.24-3.63,17l-1.27.16c-7.75,1-15.54,1.38-23.29,2.35-4.49.56-8.87,1.71-13.31,2.57-3.89.75-9.16.24-12.38,2.81-3,2.42-4.9,7.71-2.24,11.19,6.45,8.42,14.27,15.95,21.44,23.78s14.09,15.65,20.94,23.64q10,11.65,19.61,23.61,5.09,6.33,10.07,12.75c3.22,4.16,6.15,9.22,10.16,12.6,5,4.21,13,13.87,19.42,6.21,8.17-9.77,15.23-20.61,22.7-30.91L301.13,309q10.89-15,21.8-30.08c7.41-10.23,15.82-20.33,22.08-31.3,3.88-6.79-1.8-10.82-7.73-12.87Z"/></svg></div>`,
  left: `<div class="arrow left-arrow"><svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><style>.cls-1{fill:#f42f42;}</style></defs><path class="cls-1" d="M336.58,234.54c-8.07-2.58-15.08-1.46-23.47-.2q-10.28,1.54-20.58,3c-5.3.75-10.62,1.42-15.93,2.15,0-.09-.06-.19-.08-.28Q274.27,231,272,222.71c-2.77-10.22-5.62-20.43-8.45-30.64l-8.49-30.63c-3-10.66-5.13-21.89-10.43-31.66-2.4-4.43-10-2.89-11.87,1.33-4.38,10-6,21.2-8.12,31.88q-3.46,17.41-6.91,34.82-3.33,16.77-6.65,33.53c-1.1,5.51-2.55,11.24-3.63,17l-1.27.16c-7.75,1-15.54,1.38-23.29,2.35-4.49.56-8.87,1.71-13.31,2.57-3.89.75-9.16.24-12.38,2.81-3,2.42-4.9,7.71-2.24,11.19,6.45,8.42,14.27,15.95,21.44,23.78s14.09,15.65,20.94,23.64q10,11.65,19.61,23.61,5.09,6.33,10.07,12.75c3.22,4.16,6.15,9.22,10.16,12.6,5,4.21,13,13.87,19.42,6.21,8.17-9.77,15.23-20.61,22.7-30.91L301.13,309q10.89-15,21.8-30.08c7.41-10.23,15.82-20.33,22.08-31.3,3.88-6.79-1.8-10.82-7.73-12.87Z"/></svg></div>`,
  right: `<div class="arrow right-arrow"><svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><style>.cls-1{fill:#f42f42;}</style></defs><path class="cls-1" d="M336.58,234.54c-8.07-2.58-15.08-1.46-23.47-.2q-10.28,1.54-20.58,3c-5.3.75-10.62,1.42-15.93,2.15,0-.09-.06-.19-.08-.28Q274.27,231,272,222.71c-2.77-10.22-5.62-20.43-8.45-30.64l-8.49-30.63c-3-10.66-5.13-21.89-10.43-31.66-2.4-4.43-10-2.89-11.87,1.33-4.38,10-6,21.2-8.12,31.88q-3.46,17.41-6.91,34.82-3.33,16.77-6.65,33.53c-1.1,5.51-2.55,11.24-3.63,17l-1.27.16c-7.75,1-15.54,1.38-23.29,2.35-4.49.56-8.87,1.71-13.31,2.57-3.89.75-9.16.24-12.38,2.81-3,2.42-4.9,7.71-2.24,11.19,6.45,8.42,14.27,15.95,21.44,23.78s14.09,15.65,20.94,23.64q10,11.65,19.61,23.61,5.09,6.33,10.07,12.75c3.22,4.16,6.15,9.22,10.16,12.6,5,4.21,13,13.87,19.42,6.21,8.17-9.77,15.23-20.61,22.7-30.91L301.13,309q10.89-15,21.8-30.08c7.41-10.23,15.82-20.33,22.08-31.3,3.88-6.79-1.8-10.82-7.73-12.87Z"/></svg></div>`
};

// Inline SVG for the object
const objectSvg = `<svg width="100%" height="100%" viewBox="0 0 1410 1313" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" xmlns:serif="http://www.serif.com/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
    <g transform="matrix(1,0,0,1,-1642.33,-586.925)">
        <g transform="matrix(4.16667,0,0,4.16667,0,0)">
            <path d="M717.442,271.704C715.983,273.704 715.914,276.397 717.267,278.47L725.084,290.137C726.069,291.637 726.326,293.501 725.784,295.212C721.467,308.587 720.504,309.334 721.934,312.187L731.85,332.137C732.801,334.039 732.492,325.201 732.492,444.195C732.473,450.63 727.26,455.842 720.826,455.862L699.883,455.862C696.693,455.862 696.383,454.777 684.133,442.503C681.841,440.229 678.143,440.229 675.85,442.503C663.373,454.981 663.239,455.862 660.1,455.862L570.383,455.862C568.633,455.862 570.879,456.842 530.6,439.353C529.151,438.714 527.5,438.714 526.05,439.353L488.6,455.395C486.85,456.06 492.491,455.862 423.326,455.862C407.236,455.881 394.178,442.854 394.159,426.765L394.159,199.195L578.434,199.195C581.625,199.195 581.933,200.28 594.184,212.554C596.476,214.828 600.174,214.828 602.467,212.554C614.945,200.076 615.079,199.195 618.217,199.195L720.826,199.195C727.26,199.214 732.473,204.426 732.492,210.862L732.492,249.77C732.492,252.389 732.492,251.514 717.442,271.704Z" style="fill:rgb(239,196,26);fill-rule:nonzero;"/>
            <path d="M670.741,251.695L684.116,238.319C686.354,236.002 686.291,232.309 683.973,230.071C681.712,227.888 678.128,227.888 675.868,230.071L662.492,243.447L649.116,230.071C646.799,227.833 643.106,227.897 640.868,230.214C638.684,232.475 638.684,236.059 640.868,238.319L654.244,251.695L640.868,265.071C638.629,267.388 638.694,271.081 641.011,273.319C643.272,275.503 646.856,275.503 649.116,273.319L662.492,259.943L675.868,273.319C678.185,275.558 681.878,275.493 684.116,273.176C686.299,270.915 686.299,267.332 684.116,265.071L670.741,251.695Z" style="fill:rgb(192,59,43);fill-rule:nonzero;"/>
            <path d="M499.159,380.029C495.937,380.029 493.326,377.416 493.326,374.195L493.326,368.362C493.326,365.14 495.937,362.529 499.159,362.529C502.38,362.529 504.992,365.14 504.992,368.362L504.992,374.195C504.992,377.416 502.38,380.029 499.159,380.029Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M499.159,314.59C495.937,314.59 493.326,311.978 493.326,308.756L493.326,296.833C493.326,293.612 495.937,291 499.159,291C502.38,291 504.992,293.612 504.992,296.833L504.992,308.756C504.992,311.978 502.38,314.59 499.159,314.59ZM499.159,350.354C495.937,350.354 493.326,347.743 493.326,344.521L493.326,332.598C493.326,329.376 495.937,326.764 499.159,326.764C502.38,326.764 504.992,329.376 504.992,332.598L504.992,344.521C504.992,347.743 502.38,350.354 499.159,350.354Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M629.761,420.057C626.54,420.077 623.912,417.481 623.892,414.259C623.876,411.46 625.849,409.043 628.594,408.501C631.934,407.827 635.158,406.667 638.161,405.059C640.962,403.468 644.523,404.45 646.114,407.251C647.705,410.053 646.723,413.614 643.921,415.205C643.84,415.251 643.757,415.295 643.673,415.337C639.357,417.733 634.644,419.332 629.761,420.057Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M606.364,417.905C601.256,416.53 596.518,414.038 592.492,410.607C589.935,408.646 589.453,404.985 591.413,402.428C593.373,399.872 597.035,399.388 599.591,401.349C599.661,401.402 599.728,401.457 599.795,401.512C602.446,403.645 605.394,405.377 608.545,406.658C611.535,407.858 612.986,411.254 611.786,414.245C610.896,416.458 608.75,417.908 606.364,417.905Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M657.586,399.448C654.365,399.446 651.754,396.833 651.755,393.612C651.755,392.643 651.998,391.69 652.459,390.837C654.088,387.841 655.267,384.623 655.959,381.283C656.527,378.112 659.558,376.001 662.729,376.57C665.901,377.138 668.01,380.169 667.442,383.34C667.425,383.433 667.407,383.525 667.386,383.616C666.465,388.075 664.893,392.374 662.719,396.374C661.705,398.264 659.733,399.446 657.586,399.448Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M582.78,392.546C580.246,392.546 578.002,390.911 577.226,388.499C575.836,384.169 575.084,379.663 574.992,375.117C574.929,371.895 577.49,369.233 580.711,369.169C583.933,369.107 586.596,371.667 586.659,374.889C586.725,378.299 587.288,381.68 588.327,384.928C589.313,387.996 587.626,391.281 584.558,392.267C583.984,392.452 583.383,392.546 582.78,392.546Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M662.492,364.506C659.27,364.506 656.659,361.894 656.659,358.672L656.659,346.779C656.659,343.557 659.27,340.945 662.492,340.945C665.713,340.945 668.326,343.557 668.326,346.779L668.326,358.702C668.309,361.912 665.703,364.506 662.492,364.506Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M580.826,356.993C577.604,356.993 574.992,354.381 574.992,351.16L574.992,339.236C574.992,336.014 577.604,333.403 580.826,333.403C584.047,333.403 586.659,336.014 586.659,339.236L586.659,351.16C586.659,354.381 584.047,356.993 580.826,356.993Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M662.492,328.742C659.27,328.742 656.659,326.13 656.659,322.909L656.659,310.991C656.659,307.769 659.27,305.158 662.492,305.158C665.713,305.158 668.326,307.769 668.326,310.991L668.326,322.909C668.326,326.13 665.713,328.742 662.492,328.742Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M580.826,321.228C577.604,321.228 574.992,318.617 574.992,315.395L574.992,303.472C574.992,300.25 577.604,297.639 580.826,297.639C584.047,297.639 586.659,300.25 586.659,303.472L586.659,315.395C586.659,318.617 584.047,321.228 580.826,321.228Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M580.826,285.47C577.669,285.472 575.084,282.961 574.992,279.806C574.899,276.4 574.309,273.026 573.242,269.79C572.222,266.729 573.877,263.422 576.937,262.402C579.998,261.383 583.305,263.037 584.326,266.098C585.752,270.415 586.538,274.917 586.659,279.462C586.736,282.702 584.172,285.391 580.932,285.469C580.896,285.469 580.861,285.47 580.826,285.47Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M499.917,278.861C496.695,278.866 494.08,276.257 494.076,273.036C494.075,272.659 494.111,272.283 494.183,271.914C495.05,267.436 496.574,263.112 498.704,259.08C500.21,256.232 503.74,255.145 506.587,256.65C509.435,258.157 510.523,261.686 509.017,264.534C507.424,267.547 506.285,270.779 505.633,274.124C505.108,276.869 502.711,278.855 499.917,278.861Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M565.192,254.565C561.435,254.565 560.881,251.444 552.761,248.265C549.76,247.089 548.281,243.703 549.457,240.702C550.632,237.701 554.018,236.222 557.019,237.397C561.253,239.06 565.222,241.334 568.797,244.147C571.33,246.139 571.767,249.806 569.776,252.338C568.669,253.744 566.98,254.565 565.192,254.565Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M520.344,250.896C517.124,250.898 514.51,248.289 514.508,245.067C514.505,242.939 515.664,240.979 517.528,239.953C521.515,237.758 525.804,236.162 530.256,235.216C533.418,234.596 536.483,236.656 537.103,239.817C537.71,242.908 535.753,245.922 532.683,246.626C524.632,248.341 523.502,250.896 520.344,250.896Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M662.492,292.528C659.27,292.528 656.659,289.917 656.659,286.695L656.659,280.862C656.659,277.64 659.27,275.028 662.492,275.028C665.713,275.028 668.326,277.64 668.326,280.862L668.326,286.695C668.326,289.917 665.713,292.528 662.492,292.528Z" style="fill:rgb(231,76,59);fill-rule:nonzero;"/>
            <path d="M499.159,374.195C508.824,374.195 516.659,382.03 516.659,391.695C516.659,401.36 508.824,409.195 499.159,409.195C489.494,409.195 481.659,401.36 481.659,391.695C481.659,382.03 489.494,374.195 499.159,374.195Z" style="fill:rgb(237,242,243);fill-rule:nonzero;"/>
            <path d="M452.492,152.528C452.492,319.03 452.964,309.358 451.501,311.487L442.984,324.32C441.702,326.267 441.702,328.79 442.984,330.737C452.282,344.737 452.492,344.503 452.492,346.779L452.492,385.862C452.473,392.297 447.26,397.509 440.826,397.529L423.326,397.529C407.217,397.529 394.159,410.586 394.159,426.695L394.159,170.028C394.159,153.92 407.217,140.862 423.326,140.862L440.826,140.862C447.26,140.881 452.473,146.093 452.492,152.528Z" style="fill:rgb(243,213,90);fill-rule:nonzero;"/>
        </g>
    </g>
</svg>`;

// Function to generate valid moves within the grid and avoid returning to start
const generateValidMoves = (numMoves, gridRows, gridCols, startX, startY) => {
  let currentX = startX;
  let currentY = startY;
  let movesSequence = [];

  // Track the last move to avoid immediate reversals
  let lastMove = null;

  for (let i = 0; i < numMoves; i++) {
    let validMove = false;
    let nextMove;

    while (!validMove) {
      nextMove = moves[getRandomInt(0, moves.length - 1)];

      // Avoid immediate reversals (e.g., if last move was 'up', avoid 'down' next)
      if ((nextMove === 'up' && lastMove === 'down') ||
          (nextMove === 'down' && lastMove === 'up') ||
          (nextMove === 'left' && lastMove === 'right') ||
          (nextMove === 'right' && lastMove === 'left')) {
        continue; // Skip this iteration and try a different move
      }

      // Check if the move is valid within grid boundaries
      if (nextMove === 'up' && currentX > 0) {
        currentX -= 1;
        validMove = true;
      } else if (nextMove === 'down' && currentX < gridRows - 1) {
        currentX += 1;
        validMove = true;
      } else if (nextMove === 'left' && currentY > 0) {
        currentY -= 1;
        validMove = true;
      } else if (nextMove === 'right' && currentY < gridCols - 1) {
        currentY += 1;
        validMove = true;
      }
    }

    // Add the valid move to the sequence
    movesSequence.push(nextMove);
    lastMove = nextMove; // Update the last move
  }

  return { movesSequence, finalX: currentX, finalY: currentY };
};


  
  // Function to generate random unique quizzes based on grid size
  const generateQuizzes = (numQuizzes, numMoves, gridRows, gridCols) => {
    const quizzes = new Set();
  
    while (quizzes.size < numQuizzes) {
      const startX = getRandomInt(0, gridRows - 1);
      const startY = getRandomInt(0, gridCols - 1);
  
      const { movesSequence, finalX, finalY } = generateValidMoves(numMoves, gridRows, gridCols, startX, startY);
      const quizKey = `${startX},${startY},${movesSequence.join(',')}`;
  
      if (!quizzes.has(quizKey)) {
        quizzes.add(JSON.stringify({ startX, startY, movesSequence, finalX, finalY }));
      }
    }
  
    return Array.from(quizzes).map(quiz => JSON.parse(quiz));
  };
  
  // Function to generate the grid with the object placed and a solution cell
  const generateGridWithObjectAndSolution = (rows, cols, objectX, objectY, finalX, finalY, objectSvg) => {
    let gridHtml = '';
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (row === objectX && col === objectY) {
          gridHtml += `<div class="start-item">${objectSvg}</div>`;
        } else if (row === finalX && col === finalY) {
          gridHtml += `<div id="solution-block"><svg fill="lightcoral" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" viewBox="-10 0 883 1000">
   <path fill="lightcoral" d="M253 758q0 -2 -2 -2t-2 2t2 2t2 -2zM705 702q4 0 -2 -6q-1 -1 -2 -1l3 7h1zM699 689q0 -2 -2 -2t-2 2t2 2t2 -2zM657 632q0 -2 -2 -2t-2 2t2 2t2 -2zM61 144q2 -2 5 -2q7 0 22.5 6t32 14t20.5 9q23 8 130 67.5t163 96.5l12 8l31 -38q49 -59 78 -59h5q1 0 3 0.5t3 0.5 q9 0 43 -32q35 -32 44 -32q8 0 19.5 7.5t11.5 12.5t16 4l16 -2l-8 14q-10 17 -49 64q-105 130 -105 136q0 3 20 18q19 15 63.5 59t59.5 62q16 19 16 36q0 7 -3 13q-1 1 -1 4q0 8 25 46q56 90 76 144q7 18 7 24q0 5 -4 13q-7 13 -16 13q-10 0 -16 -6.5t-13 -25.5 q-8 -21 -27 -58t-27 -47l-6 -7q0 1 6 13q8 14 8 22q0 6 4 6t4 15q0 25 -7 25q-1 0 -4 -5q-16 -29 -90 -119q-20 -24 -64.5 -67.5t-63.5 -58.5l-17 -13l-6 9q-112 188 -120 195q-6 6 -19 6q-14 0 -17 3q-4 2 -33 51q-47 78 -59.5 95t-22.5 18h-4q-9 0 -16 -6t-7 -13 q0 -5 24 -44q8 -13 22 -35l13 -23l10 -20l-9 12q-10 12 -10 14t-4 1.5t-4 3.5t-12 12q-13 7 -18 7q-3 0 -3 -3q0 -2 1.5 -5.5t4 -8.5t3.5 -9q17 -48 139 -261q38 -65 38 -69q0 -2 -21 -16.5t-40 -24.5q-26 -15 -94 -58q-63 -40 -63 -71q0 -10 -14 -20q-14 -9 -18 -9 q-2 0 -34 -21q-20 -13 -26 -18.5t-7 -13.5q0 -1 -0.5 -3.5t-0.5 -3.5q0 -10 4.5 -17t11.5 -7q6 0 0 -5q-6 -4 -10 -12.5t-2 -10.5z" /></svg></div>`;
        } else {
          gridHtml += '<div></div>';
        }
      }
    }
    return gridHtml;
  };
  
  // Function to load the HTML template and replace placeholders
  const loadTemplate = (filePath, replacements) => {
    let html = fs.readFileSync(filePath, 'utf8');
    for (const key in replacements) {
      html = html.replace(new RegExp(`{{${key}}}`, 'g'), replacements[key]);
    }
    return html;
  };
  
  // Function to create an HTML quiz for debugging
  const createQuizHTML = (htmlContent, outputDir, index) => {
    const htmlPath = path.join(outputDir, `quiz-${index + 1}.html`);
    fs.writeFileSync(htmlPath, htmlContent, 'utf8');
    console.log(`HTML quiz generated: ${htmlPath}`);
  };
  
  // Function to create a standard PDF quiz without the solution
  const createQuizPDF = async (browser, htmlContent, outputDir, index) => {
    const page = await browser.newPage();
    await page.setContent(htmlContent);
  
    // Save the PDF to the specified folder
    const pdfPath = path.join(outputDir, `quiz-${index + 1}.pdf`);
    await page.pdf({ path: pdfPath, format: 'A4' });
    await page.close();
    console.log(`PDF quiz generated: ${pdfPath}`);
  };
  
  // Function to create a PDF quiz with the solution (but hide the toggle button)
  const createQuizPDFWithSolution = async (browser, htmlContent, outputDir, index) => {
    const page = await browser.newPage();
    await page.setContent(htmlContent);
  
    // Hide the toggle button and show the solution in the PDF
    await page.evaluate(() => {
      const toggleButton = document.getElementById('toggleSolution');
      if (toggleButton) {
        toggleButton.style.display = 'none';  // Hide the toggle button in the PDF
      }
      const solutionBlock = document.getElementById('solution-block');
      if (solutionBlock) {
        solutionBlock.classList.add('solution');  // Add the solution class for the PDF
      }
    });
  
    // Save the PDF to the specified folder
    const pdfPath = path.join(outputDir, `quiz-solution-${index + 1}.pdf`);
    await page.pdf({ path: pdfPath, format: 'A4' });
    await page.close();
    console.log(`PDF quiz with solution generated: ${pdfPath}`);
  };
  
  (async () => {
    const numQuizzes = 20;   // Number of quizzes to generate
    const numMoves = 10;      // Difficulty (number of moves)
  
    // Grid size can be changed here
    const gridRows = 5;      // Number of rows in grid (e.g., 4 for a 4x4 grid)
    const gridCols = 7;      // Number of columns in grid (e.g., 4 for a 4x4 grid)
  
    const outputDir = path.resolve(__dirname, 'quizzes/5x7/10_steps');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir);
    }
  
    const quizzes = generateQuizzes(numQuizzes, numMoves, gridRows, gridCols);
  
    const browser = await puppeteer.launch();
    for (let i = 0; i < quizzes.length; i++) {
      // Generate moves HTML
      const movesHtml = quizzes[i].movesSequence.map(move => svgArrows[move]).join('');
  
      // Generate the grid with the object and final solution block
      const gridHtml = generateGridWithObjectAndSolution(gridRows, gridCols, quizzes[i].startX, quizzes[i].startY, quizzes[i].finalX, quizzes[i].finalY, objectSvg);

      // Load HTML template and replace placeholders
      const htmlContent = loadTemplate('quiz-template.html', {
        quizIndex: i + 1,
        gridRows: gridRows,
        gridCols: gridCols,
        gridContent: gridHtml,
        moves: movesHtml
      });
  
      // Save HTML for debugging purposes
      // createQuizHTML(htmlContent, outputDir, i);
  
      // Generate standard quiz PDF without solution
      await createQuizPDF(browser, htmlContent, outputDir, i);
  
      // Generate the PDF with solution (without toggle button)
      await createQuizPDFWithSolution(browser, htmlContent, outputDir, i);
    }
  
    await browser.close();
    console.log('PDF quizzes and solutions generated!');
  })();