sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("apprestaurant.controller.Restaurants", {
        onSelectRestaurant: function(oEvent) {
            var sId = oEvent.getSource().getSelectedItem().getBindingContext().getProperty("RestaurantID");
            this.getOwnerComponent().getRouter().navTo("Categories", {
                restaurantId: sId
            });
        }
    });
});