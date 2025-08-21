sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("apprestaurant.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // Modelo local
            var oModel = new JSONModel(sap.ui.require.toUrl("apprestaurant/model/restaurants.json"));
            this.setModel(oModel, "restaurantData");

            // Inicializar el enrutador
            this.getRouter().initialize();
        }
    });
});
