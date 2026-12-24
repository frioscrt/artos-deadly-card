// Đồ phụ để thử đòn: dao găm, khối bê tông rơi, lá bay theo gió.
import * as T from 'three';
import { V, tron, dat, gop, hop, vl, luoi, luoiKiem } from '../khuon.js';
/** dao găm kiểu kunai của Sylvie: mũi về +y, chuôi có vòng */
export const daoGam = () => gop(luoiKiem([[0, .012], [.05, .045], [.30, 0]], .014), tron([[0, 0], [.013, 0], [.015, -.05], [.013, -.15], [0, -.15]], 12), dat(new T.TorusGeometry(.03, .008, 8, 20), [0, -.18, 0]));
export const THEP_DAO = () => vl('#9aa3ad', .25, 1);
export const khoiBT = K => { const m = luoi(hop(1.0, .8, 1.0, .05), vl('#85868d', .92, 0, { van: 'da', sau: 2.4 }), K.the); m.visible = false; return m; };
export const dichV = (a, b, k, o = V()) => o.lerpVectors(a, b, k);
