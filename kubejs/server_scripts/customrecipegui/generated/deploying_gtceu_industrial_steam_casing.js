// [customrecipe] type=Deploying | out=gtceu:industrial_steam_casing | in=tfmg:zinc_frame+create:brass_sheet
ServerEvents.recipes(event => {
  event.recipes.create.deploying(
    ['gtceu:industrial_steam_casing'],
    ['tfmg:zinc_frame', 'create:brass_sheet']
  )
})
