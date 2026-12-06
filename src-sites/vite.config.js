import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { existsSync } from 'fs'
const sites = (process.env.ONLY ? process.env.ONLY.split(',') : ['hq','yulv','gud','tire','fastclean','da-studio','nodrama','nika','aquacity','chameleon','pushkina','daima','pena','sovest','bbys','kaskad','rnk','geometria','palitra','coolman','butchers','lynails','kathari','nailartmw','nailture','hausofnails','chillcity','luxurynails','fortnails','mbvalets','skdetailing','dtail','detailingco','luxevaleting','crystalshine','mcvaleting','mcrpristine','gtdetailing','lrpremium','sevenauto','dopamine','goauto','saniembar','zhenlab','shbkpro','lanaestet','sodabeauty','kvadroline','everest','bungalo','nadezhda','magicsun','experience','oliver','goldenbeauty','cosmo','shokolad','manic','sunnyside','sunlight','ubobra','rem100','daf93','avtoforum','gayka','almaz','stiklevo','master13','mkpp','veronika','pitstop','furgon','landera','blisscloud','avtogavan','panchenko','pereobuvayka','borovlyany','bossko','beautylevel','venera','lissa','elstudio','lotos','modnoe','yts','bot','heybeauty','thetime','browswine','onlynails','ardanel','chernyus','zloy','kaktus','infiniti','shintyre','avtoshin','shineone','chizhshina','stilavto','zhebraka','loveyourself','gladko','blackeyes','nonstopnails','escobar','wegroom','vmdetail','fixator','lightstudio','fivefit','home','cv']).filter(s => existsSync(resolve(__dirname, 'src/sites/' + s + '.jsx')))
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  build: {
    outDir: process.env.OUT || 'dist', emptyOutDir: true, assetsDir: '_s', chunkSizeWarningLimit: 2000,
    rollupOptions: { input: Object.fromEntries(sites.map(s => [s, resolve(__dirname, `${s}/index.html`)])) }
  }
})
