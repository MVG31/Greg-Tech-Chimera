const $GTRegistries = Java.loadClass('com.gregtechceu.gtceu.api.registry.GTRegistries');
const $PropertyKey = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.PropertyKey');
const $ToolProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.ToolProperty');

GTCEuStartupEvents.materialModification(event => {

    $GTRegistries.MATERIALS.stream().forEach(material => {

        if (!material.hasProperty($PropertyKey.TOOL)) {
            return;
        }

        let oldTool = material.getProperty($PropertyKey.TOOL);
        let types = oldTool.getTypes();

        material.removeProperty($PropertyKey.TOOL);

        material.setProperty(
            $PropertyKey.TOOL,
            $ToolProperty.Builder.of(
                oldTool.getHarvestSpeed(),
                oldTool.getAttackDamage() * 2,
                oldTool.getDurability() * 2,
                oldTool.getHarvestLevel()
            )
            .types(types)
            .build()
        );
    });

});