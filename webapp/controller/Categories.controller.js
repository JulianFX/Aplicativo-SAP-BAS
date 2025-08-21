sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, History, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("apprestaurant.controller.Categories", {

        onInit: function () {
            this.getOwnerComponent().getRouter()
                .getRoute("Categories")
                .attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            this.restaurantIndex = oEvent.getParameter("arguments").restaurantIndex;
            var sPath = "/restaurants/" + this.restaurantIndex;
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
                this.getOwnerComponent().getRouter().navTo("Restaurants", {}, true);
            }
        },

        // ==== AGREGAR ====
        onAddCategory: function () {
            this._editPath = null;
            var oDialog = this.getView().byId("catDialog");
            oDialog.setTitle("Agregar Categoría");
            oDialog.open();
        },

        // ==== GUARDAR ====
        onSaveCategory: function () {
            var oView = this.getView();
            var sName = oView.byId("catName").getValue();
            var sDesc = oView.byId("catDesc").getValue();

            if (!sName) {
                MessageToast.show("Ingrese un nombre");
                return;
            }

            var oModel = this.getView().getModel("restaurantData");

            if (this._editPath) {
                oModel.setProperty(this._editPath + "/name", sName);
                oModel.setProperty(this._editPath + "/description", sDesc);
                MessageToast.show("Categoría editada");
                this._editPath = null;
            } else {
                var aCategories = oModel.getProperty("/restaurants/" + this.restaurantIndex + "/categories");
                aCategories.push({
                    id: Date.now(),
                    name: sName,
                    description: sDesc,
                    products: []
                });
                MessageToast.show("Categoría agregada");
            }

            oModel.refresh();
            this.onCancelCategory();
        },

        onCancelCategory: function () {
            var oView = this.getView();
            oView.byId("catName").setValue("");
            oView.byId("catDesc").setValue("");
            oView.byId("catDialog").close();
        },

        // ==== EDITAR ====
        onEditCategory: function (oEvent) {
            var oCtx = oEvent.getSource().getParent().getParent().getBindingContext("restaurantData");
            this._editPath = oCtx.getPath();

            var oCat = oCtx.getObject();
            var oView = this.getView();
            oView.byId("catName").setValue(oCat.name);
            oView.byId("catDesc").setValue(oCat.description);

            var oDialog = this.getView().byId("catDialog");
            oDialog.setTitle("Editar Categoría");
            oDialog.open();
        },

        // ==== ELIMINAR ====
        onDeleteCategory: function (oEvent) {
            var oCtx = oEvent.getSource().getParent().getParent().getBindingContext("restaurantData");
            var sPath = oCtx.getPath();

            var that = this;
            MessageBox.confirm("¿Eliminar esta categoría?", {
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        var oModel = that.getView().getModel("restaurantData");
                        var aParts = sPath.split("/");
                        var iIndex = parseInt(aParts.pop(), 10);
                        var sArrayPath = aParts.join("/");

                        var aCategories = oModel.getProperty(sArrayPath);
                        aCategories.splice(iIndex, 1);

                        oModel.refresh();
                        MessageToast.show("Categoría eliminada");
                    }
                }
            });
        },
        onSelectCategory: function (oEvent) {
            var oItem = oEvent.getParameter("listItem"); // siempre da el item clicado
            var oCtx = oItem.getBindingContext("restaurantData");
            var aParts = oCtx.getPath().split("/"); // ["", "restaurants", "0", "categories", "1"]
            
            var restaurantIndex = aParts[2];
            var categoryIndex = aParts[4];

            this.getOwnerComponent().getRouter().navTo("Products", {
                restaurantIndex: restaurantIndex,
                categoryIndex: categoryIndex
            });
        },
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("App", {}, true);
            }
        }
    });
});
