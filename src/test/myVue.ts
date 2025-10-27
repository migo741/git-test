const dep : any[] = []
let activeEffects : any = null

export function myRef(obj:any){
    obj = new Proxy(obj,{
        get(target,key){
            track()
            return target[key]
        },
        set(target,key,value){
            target[key] = value
            trigger()
            return true
        }
    })
    return obj
}

function track(){
    console.log('收集了');
    if(activeEffects){
        dep.push(activeEffects)
    }
    console.log('收集了', dep)
}

function trigger(){
    console.log('触发了');
    dep.forEach(effect => {
        effect()
    });
}

export function reactive(fn :any){
    activeEffects = fn
  fn()
  activeEffects = null
}