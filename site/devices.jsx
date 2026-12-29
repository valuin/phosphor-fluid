// The two machines the sample product runs on: a Mac window and an iPhone. Each hands its own element to what floats inside it.
import { createContext, useState } from 'react';

/** The element that menus, sheets and messages of this machine belong to. */
export const Machine = createContext(null);

export function Window({ side, children }) {
  const [el, set] = useState(null);
  return <Machine value={el}><section className="window" aria-label="Mac app" ref={set}><aside><div className="lights" aria-hidden="true"><i /><i /><i /></div>{side}</aside><div className="board">{children}</div></section></Machine>;
}

const arc = r => `M${10 - r * .74} ${13 - r * .74}A${r} ${r} 0 0 1 ${10 + r * .74} ${13 - r * .74}`;
/** Signal, Wi-Fi and battery. */
const Status = () => <svg width="69" height="12" viewBox="0 0 86 15" fill="currentColor"><path d="M0 9.6h3.2v4H0zM5.1 7h3.2v6.6H5.1zM10.2 3.9h3.2v9.7h-3.2zM15.3.8h3.2v12.8h-3.2z" /><g transform="translate(27 .4)" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={arc(11.6) + arc(7.4)} /><path d="M10 13.6 6.9 10.5a4.4 4.4 0 0 1 6.2 0z" fill="currentColor" stroke="none" /></g><rect x="54.6" y=".6" width="25" height="12.8" rx="4.2" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.1" /><rect x="56.3" y="2.3" width="21.6" height="9.4" rx="2.7" /><path d="M81 4.7v4.6c1.2-.4 1.7-1.3 1.7-2.3S82.2 5.1 81 4.7z" opacity=".5" /></svg>;

export function Phone({ children }) {
  const [el, set] = useState(null);
  return <Machine value={el}><section className="phone" aria-label="iPhone app"><div className="bezel"><div className="screen" ref={set}>{children}<div className="status" aria-hidden="true"><b>9:41</b><i /><Status /></div><i className="home-bar" /></div></div></section></Machine>;
}
