sap.ui.define([
    "sap/ui/core/util/MockServer"
], function (MockServer) {
    "use strict";

    return {
        init: function () {
            // URI base del servicio OData que simulamos
            var sServiceUrl = "/sap/opu/odata/sap/ZRESTAURANT_SRV/";

            // Crear el MockServer
            var oMockServer = new MockServer({
                rootUri: sServiceUrl
            });

            // Configuración global
            MockServer.config({
                autoRespond: true,
                autoRespondAfter: 500
            });

            // Ruta base de datos simulada
            var sPath = sap.ui.require.toUrl("apprestaurant/localservice");
            console.log("📂 sPath =", sPath);
            console.log("📄 metadata =", sPath + "/metadata.xml");
            // Cargar metadata y mockdata
            oMockServer.simulate(sPath + "/metadata.xml", {
                sMockdataBaseUrl: sPath,
                bGenerateMissingMockData: false
            });

            // Reemplazar datos con nuestros JSON manuales
            oMockServer.setRequests([
                {
                    method: "GET",
                    path: new RegExp("Restaurants(.*)"),
                    response: function (xhr) {
                        xhr.respondJSON(200, {}, jQuery.sap.syncGetJSON(sPath + "/Restaurants.json").data);
                        return true;
                    }
                },
                {
                    method: "GET",
                    path: new RegExp("Categories(.*)"),
                    response: function (xhr) {
                        xhr.respondJSON(200, {}, jQuery.sap.syncGetJSON(sPath + "/Categories.json").data);
                        return true;
                    }
                },
                {
                    method: "GET",
                    path: new RegExp("Products(.*)"),
                    response: function (xhr) {
                        xhr.respondJSON(200, {}, jQuery.sap.syncGetJSON(sPath + "/Products.json").data);
                        return true;
                    }
                }
            ]);

            // Iniciar el MockServer
            oMockServer.start();
            console.log("✅ MockServer iniciado en " + sServiceUrl);
        }
    };
});
