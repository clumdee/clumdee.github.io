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

<i>My early attempt learning JavaScript.</i><br>
<i>Originally from my <a href="http://tuastories.blogspot.com/2015/09/blog-writing-step-to-becoming-good.html">blogspot</a></i>

<br>
------------------------------------
<br>





	<link rel="stylesheet" type="text/css" href="/random/fastClickingStyle.css" />





	<p>Let's find out how fast your reaction is. Try clicking the boxes below!</p>
	<button id="startButton">Start!</button>
	<div class="clear"></div>
	<p id="result">Your reaction time will be shown here.</p>
	<p id="statHead">Your Statistics</p>
	<div class="clearR"></div>
	<table id="stat">
		<tr>
			<th>t <= 0.4 sec</th>
			<th>0.4 < t <= 0.7 sec</th>
			<th>0.7 < t <= 1 sec</th>
			<th>t > 1 sec</th>
		</tr>
		<tr>
			<td id="stat0">0</td>
			<td id="stat1">0</td>
			<td id="stat2">0</td>
			<td id="stat3">0</td>
		</tr>
	</table>

	<div class="clear"></div>

	<div id="frame">
		<div id="box"></div>
	</div>

	<script type="text/javascript" src="/random/fastClicking.js">
	</script>
