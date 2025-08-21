sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, History, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("apprestaurant.controller.Products", {

        onInit: function () {
            this.getOwnerComponent().getRouter()
                .getRoute("Products")
                .attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            this.restaurantIndex = oEvent.getParameter("arguments").restaurantIndex;
            this.categoryIndex = oEvent.getParameter("arguments").categoryIndex;

            var sPath = "/restaurants/" + this.restaurantIndex + "/categories/" + this.categoryIndex;
            this.getView().bindElement({
                path: sPath,
                model: "restaurantData"
            });
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("Categories", {
                    restaurantIndex: this.restaurantIndex
                }, true);
            }
        },

        // ================== AGREGAR ==================
        onAddProduct: function () {
            this._editPath = null; // Modo agregar
            var oDialog = this.getView().byId("addDialog");
            oDialog.setTitle("Agregar Producto");
            oDialog.open();
        },

        onSaveProduct: function () {
            var oView = this.getView();
            var sName = oView.byId("inpName").getValue();
            var sDesc = oView.byId("inpDesc").getValue();
            var fPrice = parseFloat(oView.byId("inpPrice").getValue());

            if (!sName || isNaN(fPrice)) {
                MessageToast.show("Complete nombre y precio");
                return;
            }

            var oModel = this.getView().getModel("restaurantData");

            if (this._editPath) {
                // Modo edición
                oModel.setProperty(this._editPath + "/name", sName);
                oModel.setProperty(this._editPath + "/description", sDesc);
                oModel.setProperty(this._editPath + "/price", fPrice);
                MessageToast.show("Producto editado");
                this._editPath = null;
            } else {
                // Modo agregar
                var aProducts = oModel.getProperty("/restaurants/" + this.restaurantIndex + "/categories/" + this.categoryIndex + "/products");
                aProducts.push({
                    id: Date.now(),
                    name: sName,
                    description: sDesc,
                    price: fPrice
                });
                MessageToast.show("Producto agregado");
            }

            oModel.refresh();
            this.onCancelAdd();
        },

        onCancelAdd: function () {
            var oView = this.getView();
            oView.byId("inpName").setValue("");
            oView.byId("inpDesc").setValue("");
            oView.byId("inpPrice").setValue("");
            oView.byId("addDialog").close();
        },

        // ================== EDITAR ==================
        onEditProduct: function (oEvent) {
            var oCtx = oEvent.getSource().getParent().getParent().getBindingContext("restaurantData");
            this._editPath = oCtx.getPath();

            var oProduct = oCtx.getObject();
            var oView = this.getView();
            oView.byId("inpName").setValue(oProduct.name);
            oView.byId("inpDesc").setValue(oProduct.description);
            oView.byId("inpPrice").setValue(oProduct.price);

            var oDialog = this.getView().byId("addDialog");
            oDialog.setTitle("Editar Producto");
            oDialog.open();
        },

        // ================== ELIMINAR ==================
        onDeleteProduct: function (oEvent) {
            var oCtx = oEvent.getSource().getParent().getParent().getBindingContext("restaurantData");
            var sPath = oCtx.getPath();

            var that = this;
            MessageBox.confirm("¿Seguro que deseas eliminar este producto?", {
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        var oModel = that.getView().getModel("restaurantData");
                        var aParts = sPath.split("/");
                        var iProdIndex = parseInt(aParts.pop(), 10);
                        var sArrayPath = aParts.join("/");

                        var aProducts = oModel.getProperty(sArrayPath);
                        aProducts.splice(iProdIndex, 1);

                        oModel.refresh();
                        MessageToast.show("Producto eliminado");
                    }
                }
            });
        }
    });
});
