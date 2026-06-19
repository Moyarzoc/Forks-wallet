if (!localStorage.getItem("saldoDebito")) {

    localStorage.setItem("saldoDebito", 870000);

}

if (!localStorage.getItem("saldoCredito")) {

    localStorage.setItem("saldoCredito", 3500000);

}

if (!localStorage.getItem("movimientos")) {

    let movimientos = [

        {
            tipo: "Compra",
            detalle: "Hipermercados Jumbo",
            monto: -59990
        },

        {
            tipo: "Compra",
            detalle: "Bettina",
            monto: -452000
        },

        {
            tipo: "Compra",
            detalle: "Netflix",
            monto: -7990
        }

    ];

    localStorage.setItem(
        "movimientos",
        JSON.stringify(movimientos)
    );

}