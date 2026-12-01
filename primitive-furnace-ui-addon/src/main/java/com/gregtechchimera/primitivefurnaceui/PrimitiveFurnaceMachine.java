package com.gregtechchimera.primitivefurnaceui;

import brachy.modularui.factory.PosGuiData;
import brachy.modularui.screen.UISettings;
import brachy.modularui.value.sync.PanelSyncManager;
import brachy.modularui.widget.ParentWidget;
import brachy.modularui.widgets.layout.Flow;
import com.gregtechceu.gtceu.api.blockentity.BlockEntityCreationInfo;
import com.gregtechceu.gtceu.api.recipe.gui.GTRecipeTypeMachineWidget;
import com.gregtechceu.gtceu.common.machine.multiblock.primitive.PrimitiveBlastFurnaceMachine;
import com.gregtechceu.gtceu.common.mui.GTGuiTextures;

public final class PrimitiveFurnaceMachine extends PrimitiveBlastFurnaceMachine {
    public PrimitiveFurnaceMachine(BlockEntityCreationInfo info) {
        super(info);
    }

    @Override
    public void buildMainUI(
            ParentWidget<?> parent,
            PosGuiData guiData,
            PanelSyncManager syncManager,
            UISettings settings
    ) {
        var content = Flow.col().coverChildren().center();
        content.child(new GTRecipeTypeMachineWidget(
                getRecipeType(),
                syncManager,
                this,
                () -> getRecipeLogic().getProgressPercent()
        ));

        parent.size(196, 94).background(GTGuiTextures.BACKGROUND_PRIMITIVE);
        parent.child(content);
    }
}
