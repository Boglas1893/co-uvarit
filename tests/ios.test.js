import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shortcutName,shortcutURL} from '../timer.js'

test('iPhone – zkratka obsahuje jen minutku s počtem minut převzatým z odkazu',()=>{
 const source=readFileSync('ios/Minutka.plist','utf8')
 const url=new URL(shortcutURL(35))
 assert.ok(source.includes('<key>WFWorkflowName</key><string>'+shortcutName+'</string>'))
 assert.equal(url.searchParams.get('name'),shortcutName)
 assert.equal(url.searchParams.get('text'),'35')
 assert.equal(url.searchParams.get('input'),'text')
 assert.equal(source.match(/<key>WFWorkflowActionIdentifier<\/key>/g)?.length,1)
 assert.match(source,/<string>is\.workflow\.actions\.timer\.start<\/string>/)
 assert.match(source,/<key>Magnitude<\/key>\s*<dict>\s*<key>Type<\/key><string>ExtensionInput<\/string>/)
 assert.ok(source.includes('<key>Unit</key><string>min</string>'))
})
