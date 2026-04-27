function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5jabfrKgPVX":
        Script1();
        break;
      case "6m5mCYMTVUp":
        Script2();
        break;
      case "63w2K1qiWc4":
        Script3();
        break;
      case "699x9FcciVW":
        Script4();
        break;
      case "5zadWfU5vp2":
        Script5();
        break;
      case "5rmtjuDTpvG":
        Script6();
        break;
      case "6TWe6q9NrY5":
        Script7();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  const target = object('6lwxLOAL3mN');
const duration = 750;
const easing = 'ease-out';
const id = '6K4dSubxXEY';
const tiltAmount = 6;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6HCY1Bk3Yd7');
const duration = 750;
const easing = 'ease-out';
const id = '62dprXhkHVC';
const tiltAmount = 6;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('5xWrP1a07te');
const duration = 750;
const easing = 'ease-out';
const id = '5iqbQjypt0I';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6d29yQuoT95');
const duration = 750;
const easing = 'ease-out';
const id = '6pVVQMAFbRe';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('5cd6dJ7Vtpj');
const duration = 750;
const easing = 'ease-out';
const id = '5iAPwHczBYO';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6HsDkVMrfq7');
const duration = 750;
const easing = 'ease-out';
const id = '6FJfJmRxuBy';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6E887fXnMRF');
const duration = 750;
const easing = 'ease-out';
const id = '6mt4YgEQJ7L';
const floatAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: `0 -${floatAmount}px` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
