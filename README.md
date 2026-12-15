# [Koninklijke Kunst](https://koninklijkekunst.nl/)

Interactive Internet artwork from 2012.

![Screenshot.](https://netplasticism.com/images/screenshot-1024x768-243.jpg)

## Implementation

Serve `www/` as the document root. The floor starts at 1 × 1 CSS pixel per square, with black at the top left. Each click, tap or native keyboard activation doubles the square size. Once one black square covers the entire interior (both dimensions), the next activation returns to 1 × 1. Resizing preserves the square size and recalculates the visible pattern. The 1 CSS pixel gold frame is independent of the pattern.

`floor.js` generates small repeated Canvas 2D tiles (maximum 256 × 256 pixels), with an SVG tile fallback. Larger white squares are painted as clipped positioned elements, so there is no fixed maximum stage or full-screen bitmap allocation. With JavaScript disabled, the initial pattern remains visible. The 404 page retains its inverted 512-pixel checkerboard, using an inline SVG instead of a GIF. The original GIFs and sandbox experiment remain recoverable in Git history; the favicon is unchanged.

## Review

Open `www/index.html` in a browser or serve `www/` locally. Test one step per mouse click, touch tap and keyboard activation, the black state and reset, portrait/landscape resizing, and a viewport wider than 4096 pixels. Check that the border remains gold and the first square remains black. The original analytics and installable-app metadata are unchanged.
