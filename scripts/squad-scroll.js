// squad-scroll.js
// Lets visitors browse the team row with arrow buttons or by clicking and dragging.

(function () {
    var scroller = document.getElementById('squadScroller');
    if (!scroller) return;

    var prev = document.querySelector('.squad-prev');
    var next = document.querySelector('.squad-next');

    // How far one arrow click moves: about one headshot
    function step() {
        var fig = scroller.querySelector('figure');
        return fig ? fig.offsetWidth + 20 : 200;
    }

    // Dim an arrow when there's nothing more to see in that direction
    function updateArrows() {
        var max = scroller.scrollWidth - scroller.clientWidth;
        prev.disabled = scroller.scrollLeft <= 2;
        next.disabled = scroller.scrollLeft >= max - 2;
        var noScroll = max <= 2;
        prev.hidden = noScroll;
        next.hidden = noScroll;
    }

    prev.addEventListener('click', function () {
        scroller.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
        scroller.scrollBy({ left: step(), behavior: 'smooth' });
    });

    // Keyboard: left/right arrow keys when the row is focused
    scroller.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { scroller.scrollBy({ left: step(), behavior: 'smooth' }); e.preventDefault(); }
        if (e.key === 'ArrowLeft')  { scroller.scrollBy({ left: -step(), behavior: 'smooth' }); e.preventDefault(); }
    });

    // Click and drag
    var dragging = false, startX = 0, startScroll = 0, moved = false;

    scroller.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch') return; // phones already swipe natively
        dragging = true;
        moved = false;
        startX = e.clientX;
        startScroll = scroller.scrollLeft;
        scroller.classList.add('dragging');
        scroller.setPointerCapture(e.pointerId);
    });

    scroller.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 3) moved = true;
        scroller.scrollLeft = startScroll - dx;
    });

    function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        scroller.classList.remove('dragging');
        if (scroller.hasPointerCapture(e.pointerId)) scroller.releasePointerCapture(e.pointerId);
    }
    scroller.addEventListener('pointerup', endDrag);
    scroller.addEventListener('pointercancel', endDrag);

    // Stop the browser from dragging the photo itself
    scroller.addEventListener('dragstart', function (e) { e.preventDefault(); });

    scroller.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    window.addEventListener('load', updateArrows);
    updateArrows();
})();
