/*global QUnit*/

sap.ui.define([
	"apprestaurant/apprestaurant/controller/AppRestaurant.controller"
], function (Controller) {
	"use strict";

	QUnit.module("AppRestaurant Controller");

	QUnit.test("I should test the AppRestaurant controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
