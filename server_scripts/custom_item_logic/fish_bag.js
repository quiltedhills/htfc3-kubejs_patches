// Technically not a custom item, but the vanilla cod bucket needs so much stuff to work that it's best to make this a separate script
const $DispenserBlock = java('net.minecraft.world.level.block.DispenserBlock')
const $DispenseItemBehavior = java('net.minecraft.core.dispenser.DispenseItemBehavior')

// This tracks cod bag usages and tries to catch and remove empty buckets
onEvent('item.right_click', event => {
    if (event.item.id != 'minecraft:cod_bucket') return
    event.server.runCommandSilent(`execute at ${event.player.id} run playsound minecraft:entity.generic.splash master @a ~ ~ ~ 1 2`)
    if (event.player.isCreativeMode()) return

    event.server.scheduleInTicks(1, () => {
        if (event.item == 'minecraft:bucket') {
            // all is good and bucket is found!
            event.item.count--
        } else {
            // queue up removal
            if (event.player.persistentData.fishDoomAndGloom == undefined) event.player.persistentData.fishDoomAndGloom = 1
            else event.player.persistentData.fishDoomAndGloom++
        }
    })
})

// This is a watchdog for players that have used a cod bag, but have snatches the bucket away to somewhere safe
onEvent('player.tick', event => {
    if ((event.level.time % 20) != 0) return

    const bucketsToClear = event.player.persistentData.fishDoomAndGloom
    if (bucketsToClear == undefined || bucketsToClear < 1) return
    
    const bucketsRemoved = event.player.minecraftPlayer.getInventory().clearOrCountMatchingItems(
        stack => stack.is(Item.of('minecraft:bucket').item), bucketsToClear, event.player.minecraftPlayer.getInventory()
    )

    if (bucketsRemoved > 0) event.player.persistentData.fishDoomAndGloom -= bucketsRemoved
})

// This is to fix dispensers being able to bypass the above stuff
onEvent('server.load', event => {
    $DispenserBlock.registerBehavior(Item.of('minecraft:cod_bucket').item, $DispenseItemBehavior.NOOP)
})

// Also see deployer fix in `kubejs/startup_scripts/fish_bag.js`!