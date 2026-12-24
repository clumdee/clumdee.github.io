---
title: "Fast clicking with JavaScript"
date: 2015-08-12
category: random
slug: "fast-clicking-javascript"
description: "A tiny interactive reaction-time mini-game built as an early JavaScript exercise."
lang: en
tags: ["javascript", "interactive", "game"]
math: false
---

*My early attempt learning JavaScript.*  
*Originally from my [blogspot](http://tuastories.blogspot.com/2015/09/blog-writing-step-to-becoming-good.html).*

---

<link rel="stylesheet" type="text/css" href="/random/fastClickingStyle.css" />

<div id="fast-clicking-app">
<p>Let's find out how fast your reaction is. Try clicking the boxes below!</p>
<button id="startButton" type="button">Start!</button>
<div class="clear"></div>
<p id="result">Your reaction time will be shown here.</p>
<p id="statHead">Your Statistics</p>
<div class="clearR"></div>
<table id="stat">
<thead>
<tr>
<th>t &le; 0.4 sec</th>
<th>0.4 &lt; t &le; 0.7 sec</th>
<th>0.7 &lt; t &le; 1 sec</th>
<th>t &gt; 1 sec</th>
</tr>
</thead>
<tbody>
<tr>
<td id="stat0">0</td>
<td id="stat1">0</td>
<td id="stat2">0</td>
<td id="stat3">0</td>
</tr>
</tbody>
</table>
<div class="clear"></div>
<div id="frame">
<div id="box"></div>
</div>
</div>

<script type="text/javascript" src="/random/fastClicking.js"></script>
