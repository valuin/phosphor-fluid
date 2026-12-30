"""Natural vibration modes of every Phosphor icon, compressed to polynomial fields.
run: uv run --with numpy --with scipy --with svgelements --with pillow --with matplotlib python modes2.py [limit]
v2: body = the ink itself, enclosed holes are soft membrane, and icons with a wide flat base stand on it (base fixed).
"""
from functools import partial
if __package__:
    from . import modes
else:
    import modes
import numpy as np
from scipy import ndimage

def membrane(ink):
    grid = 64
    def cells(pixels):
        return pixels.reshape(grid,4,grid,4).mean((1,3)) > .35

    cell = cells(ink)
    soft = cells(ndimage.binary_fill_holes(ink) & ~ink) & ~cell
    y, x = np.nonzero(cell)
    low = y.max()
    base = np.unique(x[y >= low - 1])
    if len(base) < .5 * (x.max() - x.min() + 1):
        return cell, soft, np.array([], dtype=int)

    # Fix both directions at the four corners of each cell along the base.
    nodes = low * (grid + 1) + base[:, None] + [0, 1, grid + 1, grid + 2]
    return cell, soft, (2 * nodes[..., None] + [0, 1]).ravel()

solve = partial(modes.solve, body=membrane)

if __name__ == "__main__":
    modes.run(solve, "modes2.json")
