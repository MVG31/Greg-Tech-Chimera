Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.PropertyKey');
Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.ToolProperty');

GTCEuStartupEvents.materialModification(event => {

    // =========================================
    // COPPER TOOLS
    // =========================================

    if (GTMaterials.Copper.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.Copper.removeProperty(PropertyKey.TOOL);
    }

    GTMaterials.Copper.setProperty(
        PropertyKey.TOOL,
        ToolProperty.Builder.of(2.0, 1.5, 192, 2)
            .types(
                GTToolType.PICKAXE,
                GTToolType.SHOVEL,
                GTToolType.AXE,
                GTToolType.HOE,
                GTToolType.SWORD,
                GTToolType.MINING_HAMMER,
                GTToolType.HARD_HAMMER,
                GTToolType.SAW,
                GTToolType.WRENCH,
                GTToolType.FILE,
                GTToolType.SCREWDRIVER,
                GTToolType.WIRE_CUTTER,
                GTToolType.MORTAR,
                GTToolType.KNIFE
            )
            .build()
    );


    // =========================================
    // LEAD SOFT MALLET
    // =========================================

    if (GTMaterials.Lead.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.Lead.removeProperty(PropertyKey.TOOL);
    }

    GTMaterials.Lead.setProperty(
        PropertyKey.TOOL,
        ToolProperty.Builder.of(0, 0, 512, 1)
            .types(
                GTToolType.SOFT_MALLET
            )
            .build()
    );


    // =========================================
    // BRASS SOFT MALLET
    // =========================================

    if (GTMaterials.Brass.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.Brass.removeProperty(PropertyKey.TOOL);
    }

    GTMaterials.Brass.setProperty(
        PropertyKey.TOOL,
        ToolProperty.Builder.of(0, 0, 1024, 1)
            .types(
                GTToolType.SOFT_MALLET
            )
            .build()
    );

});
