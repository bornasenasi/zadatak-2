import { voznje } from "./VoznePodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: voznje}
}

// 2/4 Create od CRUD
async function dodaj(voznja){
    if(voznje.length === 0){
        voznja.sifra = 1
    } else {
        voznja.sifra = voznje[voznje.length - 1].sifra + 1
    }
    voznje.push(voznja)
}

export default{
    get,
    dodaj
}
