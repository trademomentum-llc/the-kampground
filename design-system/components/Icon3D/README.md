A small 3D scene that turns with the pointer and comes to life when opened: `rv`, `tent`, `cabin`, `pond`, `trail`, `event`.

- Load `components/bundle.js`, then write `<kg-icon name="cabin" size="144"></kg-icon>`. In React use `Kampground.Icon3D` with the same props.
- Put the matching still image from the Icons group inside the tag. It shows if 3D is not available.
- **Pointer:** moving over the icon, or over the AmenityCard around it, tilts and opens it. Dragging spins it. A tap or click opens or closes it.
- **Keyboard:** add `interactive` to make it focusable. Left and right arrows turn it; Enter or Space opens and closes it. Without `interactive` it is decoration and hidden from screen readers.
- **Label:** each interactive icon announces its name. Set `label` to change it.
- **Reduced motion:** nothing moves by itself. Dragging and arrow keys still turn it.
- What opening does: the RV awning rolls out, tent flaps part, the cabin door opens, a fish jumps, a marker walks the trail, the hall doors slide back and the lights twinkle.
- Colors come from the five brand tokens plus `cream`, `forest` and `stone`; change a token and the models follow.
- Use at 96px or larger. For smaller sizes, email and print, use the still images.
- The script is about 530 KB, 138 KB compressed. Load it with `defer`, once per page.
