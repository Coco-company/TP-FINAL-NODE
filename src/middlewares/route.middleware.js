const routeCheck = (req, res, next) => {
    res.status(404).send('Recurso no encontrado');
}

//app.use((req,res,next) => res.status(500).send('Error interno'));

export default routeCheck;