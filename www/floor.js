(function () {
    "use strict";

    var floor = document.getElementById("floor");
    var size = 1;
    var tiles = {};
    var tile = document.createElement("canvas");
    var context = null;

    // Only generate small raster tiles, never a viewport-sized bitmap.
    try {
        context = tile.getContext && tile.getContext("2d");
    } catch (error) {
        // SVG tiles also work without Canvas 2D.
    }

    function tileURL(d) {
        if (!tiles[d]) {
            var url;
            if (context) {
                try {
                    tile.width = tile.height = d * 2;
                    context.fillStyle = "#000";
                    context.fillRect(0, 0, d * 2, d * 2);
                    context.fillStyle = "#fff";
                    context.fillRect(d, 0, d, d);
                    context.fillRect(0, d, d, d);
                    url = tile.toDataURL("image/png");
                    if (url === "data:,") { url = null; }
                } catch (error) {
                    // Fall back to an SVG of the same tile.
                }
            }
            if (!url) {
                url = "data:image/svg+xml," + encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" width="' + d * 2 +
                    '" height="' + d * 2 + '"><path fill="white" d="M' + d +
                    ' 0h' + d + 'v' + d + 'H' + d + 'zM0 ' + d + 'h' + d +
                    'v' + d + 'H0z"/></svg>'
                );
            }
            tiles[d] = 'url("' + url + '")';
        }
        return tiles[d];
    }

    function paint() {
        var width = floor.clientWidth;
        var height = floor.clientHeight;
        var x, y, start, square, fragment;

        floor.innerHTML = "";
        floor.style.backgroundImage = "none";
        if (!width || !height || size >= Math.max(width, height)) { return; }

        if (size <= 128) {
            floor.style.backgroundImage = tileURL(size);
            return;
        }

        // For larger squares draw only the visible white rectangles. The
        // black background is the other half of the checkerboard.
        fragment = document.createDocumentFragment();
        for (y = 0; y < height; y += size) {
            start = y % (size * 2) === 0 ? size : 0;
            for (x = start; x < width; x += size * 2) {
                square = document.createElement("span");
                square.style.left = x + "px";
                square.style.top = y + "px";
                square.style.width = Math.min(size, width - x) + "px";
                square.style.height = Math.min(size, height - y) + "px";
                fragment.appendChild(square);
            }
        }
        floor.appendChild(fragment);
    }

    function advance() {
        var extent = Math.max(floor.clientWidth, floor.clientHeight);
        if (!extent) { return; }
        size = size >= extent ? 1 : size * 2;
        paint();
    }

    // A native click covers mouse, tap and keyboard activation of the button.
    // Do not register touchend, pointerup or a second click handler.
    document.body.onclick = advance;
    if (window.addEventListener) {
        window.addEventListener("resize", paint, false);
    } else if (window.attachEvent) {
        window.attachEvent("onresize", paint);
    } else {
        window.onresize = paint;
    }
    paint();
}());
