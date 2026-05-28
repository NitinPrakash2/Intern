import { createApp } from "vue";
import type { _p_TYP, _$p_TYP } from "../shared/types";
//set..
import Comp from "./index.vue";

const index = async (_p:_p_TYP) => {
    return {
        set: async (_pp:_$p_TYP,) => {
            console.log(`--custom [${_pp[`data`][`curr`].type}]`);


            //set..
            const props = {
                _p:_p,
                _pp:_pp,
            };
            const app = createApp(Comp, props);
            const pv = _pp?.data?.curr?.custom?.lib?.primevue;
            if (pv) Array.isArray(pv) ? app.use(pv[0], pv[1]) : app.use(pv);
            


            //set..
            const _$u = {
            };
            const _$r = {
                r: (()=>{
                let _n = ``;
                return _n;
                })(),
                style: (() => {
                let _n = ``;
                /*_n = `
                .${_p.f.name(`text`)} {
                   background: #cccccc;
                }
                `;*/
                return _n;
                })(),
                //set..
                evt: {
                    change: () => {
                        _p.f.call("msg",{
                            type:`change`,
                            _p:_p,
                            _pp:_pp,
                            custom:{},
                        });

                    }
                }
            };

 
            // Mount into the element created by test_1.ts: id="c-u-s-t-o-m_${id}"
            const _id = _pp?.data?.curr?.id ?? ``;
            const mountEl =
                document.getElementById(`c-u-s-t-o-m_${_id}`) ||
                document.getElementById(_p.f.name("c-u-s-t-o-m_"));

            if (mountEl) app.mount(mountEl);
            /*mE!.onclick = () => { console.log(`--root`);};
            (async(mE) => {
            //set..
            _p.f.call("msg", {
                    type: `add`,
                    _p: _p,
                    _pp: _pp,
                    custom: {},
                    //set..
                    $d: _pp[`data`].curr[`data`],
                    el: mE!

            });
            })(mE);*/
            return _$r;
        },
    };
}


export {index, index as custom}