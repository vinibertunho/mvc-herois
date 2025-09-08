import data from "../models/data.js";
const { viloes } = data;

const getAllViloes = (req, res) => {
    let resultado = viloes
    res.status(200).json({
        total:resultado.length,
        data: resultado
    })
}
export { getAllViloes }