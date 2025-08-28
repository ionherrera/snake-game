interface Segment {
  x: number;
  z: number;
}

export function useSnake() {
  const GRID_SIZE = 20;
  const snake = ref<Segment[]>([
    { x: 10, z: 10 },
    { x: 9, z: 10 },
    { x: 8, z: 10 },
  ]);
  const food = ref<Segment>({ x: 15, z: 15 });
  const direction = ref("right");

  function changeDirection(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowUp":
        if (direction.value !== "down") direction.value = "up";
        break;
      case "ArrowDown":
        if (direction.value !== "up") direction.value = "down";
        break;
      case "ArrowLeft":
        if (direction.value !== "right") direction.value = "left";
        break;
      case "ArrowRight":
        if (direction.value !== "left") direction.value = "right";
        break;
    }
  }

  function moveSnake() {
    if (!snake.value.length) return; // protección extra

    const head = snake.value[0];
    if (!head) return; // extra validación por seguridad

    const newHead: Segment = { ...head };

    switch (direction.value) {
      case "up":
        newHead.z -= 1;
        break;
      case "down":
        newHead.z += 1;
        break;
      case "left":
        newHead.x -= 1;
        break;
      case "right":
        newHead.x += 1;
        break;
    }

    // Colisiones con paredes
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.z < 0 ||
      newHead.z >= GRID_SIZE
    ) {
      resetGame();
      return;
    }

    // Colisión con cuerpo
    if (snake.value.some((seg) => seg.x === newHead.x && seg.z === newHead.z)) {
      resetGame();
      return;
    }

    snake.value.unshift(newHead);

    // Comer comida
    if (newHead.x === food.value.x && newHead.z === food.value.z) {
      generateFood();
    } else {
      snake.value.pop();
    }
  }

  function generateFood() {
    let newFood: Segment;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        z: Math.floor(Math.random() * GRID_SIZE),
      };
      // Repite mientras coincida con algún segmento de la serpiente
    } while (
      snake.value.some((seg) => seg.x === newFood.x && seg.z === newFood.z)
    );

    food.value = newFood;
  }

  function resetGame() {
    snake.value = [
      { x: 10, z: 10 },
      { x: 9, z: 10 },
      { x: 8, z: 10 },
    ];
    direction.value = "right";
    generateFood();
  }

  function getSnakeColor(index: number) {
    if (index === 0) return "green"; // cabeza
    else if (index === snake.value.length - 1) return "darkgreen"; // cola
    else return "limegreen"; // cuerpo
  }

  onNuxtReady(() => {
    setInterval(moveSnake, 200); // velocidad del juego
  });

  return { snake, food, getSnakeColor, changeDirection, GRID_SIZE };
}
