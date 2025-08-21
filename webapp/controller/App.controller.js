sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("apprestaurant.controller.App", {

        onSelectRestaurant: function (oEvent) {
            var oCtx = oEvent.getSource().getBindingContext("restaurantData");
            var iIndex = oCtx.getPath().split("/")[2]; 
            console.log("Navegando a:", iIndex);
            this.getOwnerComponent().getRouter().navTo("Categories", {
                restaurantIndex: iIndex
            });
        },

        // Filtro por búsqueda
        onSearchRestaurant: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var sCity = this.byId("filterCity").getSelectedKey();
            this._applyFilters(sQuery, sCity);
        },

        // Filtro por ciudad
        onFilterCity: function (oEvent) {
            var sCity = oEvent.getParameter("selectedItem").getKey();
            var sQuery = this.byId("searchRestaurants").getValue();
            this._applyFilters(sQuery, sCity);
        },

        // Aplica ambos filtros combinados
        _applyFilters: function (sQuery, sCity) {
            var oList = this.byId("restaurantList");
            var oBinding = oList.getBinding("items");
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("name", FilterOperator.Contains, sQuery),
                        new Filter("address", FilterOperator.Contains, sQuery)
                    ],
                    and: false
                }));
            }

            if (sCity) {
                aFilters.push(new Filter("city", FilterOperator.EQ, sCity));
            }

            oBinding.filter(aFilters);
        },
        onThemeChange: function (oEvent) {
            var bDark = oEvent.getParameter("state");
            if (bDark) {
                sap.ui.getCore().applyTheme("sap_fiori_3_dark");
            } else {
                sap.ui.getCore().applyTheme("sap_fiori_3");
            }
        }
    });
});
