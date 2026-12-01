// [customrecipe] type=TagRemove | item=minecraft:name_tag | tag=gtceu:crafting_tools/hammer | registry=item
ServerEvents.tags('item', event => {
  event.remove('gtceu:crafting_tools/hammer', 'minecraft:name_tag')
})
