/*let tileMap, lane1, lane2, lawnmower, walls
let tileSize = 10;
let backImg;
let state1 = 0;
let state2 = 0;
let state3 = 0;
let state4 = 0;
let playButton;
let settingsButton;
let helpButton;
let enemyGp;
let seconds = 1;
let enemies = [];
let lastSpawnTime = 0;
let spawnInterval = 2000; //mili

let videoSetting, audioSetting, backButton;

function preload(){
	backImg = loadImage('image.png');
}

function setup(){
//new Canvas(1400, 600);
new Canvas(windowWidth, windowHeight);

playButton = new Sprite(windowWidth/2, 200, 200, 75, 'k');
playButton.text = "Play"
playButton.color = ('green');
  
settingsButton = new Sprite(windowWidth/2, 300, 200, 75, 'k');
settingsButton.text = "Settings"
settingsButton.color = ('green');
  
helpButton = new Sprite(windowWidth/2, 400, 200, 75, 'k');
helpButton.text = "Help"
helpButton.color = ('green');

//background(backImg);

//loadTilemap();

}

function draw(){

	Play();

	if(millis() - lastSpawnTime > spawnInterval)
	{
		summonEnemy(199,2,tileSize,enemies);
		lastSpawnTime = millis();
	}

	Settings();

	Help();

	//background(backImg);

}

function Play(){
  
	if(state1 == 0)
	{  
	   background(backImg);
	  //menu here
	  if(playButton.mouse.pressed())
		{
		  state1 = 1;
		  playButton.remove();
		  settingsButton.remove();
		  helpButton.remove();
		}
	}
	else if(state1 == 1)
	{  
	  loadTileMap();
	  //background(255,0,0);
	  //loads tilemap after button has been clicked
	}
	
  }
  
  function Settings(){
	
	if(state2 === 0)
	{
	  background(0);
	  
	  if(settingsButton.mouse.pressed())
		{
		  state2 = 2;
		  playButton.remove();
		  settingsButton.remove();
		  helpButton.remove();
		  //window.open('http://127.0.0.1:5500/');
		}
	  
	}
	else if(state2 = 2){
	  
		loadSettings();
	  //background(255, 0, 0);
	  //loads second menu after button has been clicked
	}
	
  }
  
  function Help(){
	
	if(state3 == 0)
	  {
		background(0);
		
		if(helpButton.mouse.pressed())
		  {
			state3 = 3;
			playButton.remove();
			settingsButton.remove();
			helpButton.remove();
		  }
	  }
	else if(state3 = 3){
	  
	  background(0, 0, 255);
	  //loads third menu after button has been clicked
	}
  }

function loadTileMap(){

walls = new Group();
walls.w = 9;
walls.h = 9;
walls.tile = 'b';
walls.color = 'black'
walls.collider = 's';
walls.image = 'pvzBush.png'

lane1 = new Group();
lane1.w = 9;
lane1.h = 9;
lane1.tile = 'g'
lane1.color = 'green'
lane1.collider = 'n';

laneEnemies = new Group();
laneEnemies.w = 9;
laneEnemies.h = 9;
laneEnemies.tile = 'f'
laneEnemies.color = 'grey'
laneEnemies.collider = 'n';

lane2 = new Group();
lane2.w = 9;
lane2.h = 9;
lane2.tile = 'G'
lane2.color = 'blue'
lane2.collider = 'n';

lawnmower = new Group();
lawnmower.w = 9;
lawnmower.h = 9;
lawnmower.tile = 'c'
lawnmower.color = 'red'
lawnmower.collider = 'n';

endGp = new Group();
endGp.w = 9;
endGp.h = 9;
endGp.tile = 'X'
endGp.color = 'yellow'
endGp.collider = 'n';

enemyGp = new Group();
enemyGp.color = 'red'
enemyGp.x = 500;
enemyGp.y = 500;
enemyGp.w = 10;
enemyGp.h = 10;
enemyGp.collider = 'n';

tileMap = new Tiles(["..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
"..............................................................................................................................................",
".......bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"......Xcffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
"......XcGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"......Xcgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
"......XcGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"......Xcgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
".......bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
],500,234,10,10);

//background('skyblue');

  }

  function loadSettings(){
	state1 = 2;
	videoSetting = new Sprite(windowWidth/2, 200, 200, 75, 'k');
	videoSetting.text = "Video Settings"
	videoSetting.color = ('green');
	
	audioSetting = new Sprite(windowWidth/2, 300, 200, 75, 'k');
	audioSetting.text = "Audio Settings"
	audioSetting.color = ('green');

	backButton = new Sprite(windowWidth/2, 400, 200, 75, 'k');
	backButton.text = "Return"
	backButton.color = ('green');
	}

	function loadBack()
{
	if(state4 == 0)
	{
		background(255,0,0)
		if(backButton.mouse.pressed())
		{
			state4 = 1;
			videoSetting.remove();
			audioSetting.remove();
			backButton.remove();
		}
	}
	else if(state4 == 1)
	{
		//window.history.back();
	}
}

function summonEnemy(tileX, tileY, tileSize, enemyGroup) {
  let pixelX = tileX * tileSize + tileSize / 2;
  let pixelY = tileY * tileSize + tileSize / 2;

  let enemy = new Sprite(pixelX, pixelY, tileSize * 0.8, tileSize * 0.8);
  enemy.color = 'red';
  enemy.speed = 1;
  enemy.direction = 'left';

  enemyGroup.push(enemy);
}*/

let tileSize = 32;
let tileMap;

function setup()
{
	createCanvas(windowWidth, windowHeight);

	allSprites.tileSize = tileSize;

	tower = new Group();
	tower.collider = 's'

	placeable = new Group();
	placeable.tile = '1';
	placeable.w = 1;
	placeable.h = 1;
	placeable.color = 'green';
	placeable.collider = 'n'
	
	start = new Group();
	start.tile = 's';
	start.visible = false;

	end = new Group();
	end.tile = 'f';
	end.visible = false;

	node = new Group();
	node.w = 1;
	node.h = 1;
	node.collider = 'n';

	enemies = new Group();
	enemies.w = 1;
	enemies.h = 1;
	enemies.counter = 0;
	enemies.collider = 'k';
	enemies.health = '1';

	projectile = new Group();
	projectile.radius = 0.3;
	projectile.collider = 'n';
	projectile.life = 100;

	world.add(start);
	world.add(end);
	world.add(node);

	tileMap = new Tiles(
		[
			"f111111111111111111s",
			"f111111111111111111s",
			"f111111111111111111s",
			"f111111111111111111s",
			"f111111111111111111s"
		], 1, 1, 1, 1)

	var matrix = [
		//0,0
		[f, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, s],
		[f, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, s],
		[f, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, s],
		[f, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, s],
		[f, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, s]
	];

	let grid = new PF.Grid(matrix);
	let finder = new PF.AStarFinder();

	a = start[0].x - 1;
	b = start[0].y - 1;
	c = end[0].x - 1;
	d = end[0].y - 1;

	path = finder.findPath(a, b, c, d, grid);

	for(p of path){
		let n = new node.Sprite(p[0] + 1, p[1] + 1)
	}
}

function draw()
{

}