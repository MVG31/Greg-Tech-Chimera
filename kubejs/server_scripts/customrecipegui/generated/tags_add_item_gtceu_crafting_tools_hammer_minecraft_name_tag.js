// [customrecipe] type=TagAdd | item=minecraft:name_tag | tag=gtceu:crafting_tools/hammer | registry=item
ServerEvents.tags('item', event => {
  event.add('gtceu:crafting_tools/hammer', 'minecraft:name_tag')
})
