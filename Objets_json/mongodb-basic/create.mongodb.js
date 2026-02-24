use('mi_base_de_datos_gemc');
db.usuarios.insertOne({
    nombre:"carlos santana",
    edad:"67",
    email:"carlos-cityboy@ejemplo.com",
    isActive: false,
    saldo:67676767.6767,
    fecharegistro: new Date(),
    genero:"masculino",
    cuidad:"L.A.",
    idiomas: ["español","ingles"],
    numerostelefono:["6767676767,6767676767"],
    });