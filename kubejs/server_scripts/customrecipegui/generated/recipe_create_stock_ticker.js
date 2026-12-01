// [customrecipe] type=Shaped 3x3 | out=create:stock_ticker | in=minecraft:paper,create:transmitter,create:electron_tube,gtceu:copper_plate,gtceu:gold_plate,minecraft:glass,create:andesite_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:stock_ticker', 1),
    [
      'ABC',
      'DEF',
      'GFG'
    ],
    {
      A: 'minecraft:paper',
      B: 'create:transmitter',
      C: 'create:electron_tube',
      D: 'gtceu:copper_plate',
      E: 'gtceu:gold_plate',
      F: 'minecraft:glass',
      G: 'create:andesite_casing'
    }
  )
})
