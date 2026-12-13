import test from 'node:test';
import assert from 'node:assert/strict';
import { classifySchemaDrift } from '../src/index.mjs';
test('empty or coercible non-text dossiers do not reach schema classification',async()=>{
  for (const text of [' ',{field:'a'}]) {
    const input={id:'fixture',text,source:{url:'https://example.org/data',date:'2026-12-13'}};
    await assert.rejects(classifySchemaDrift(input,{decide(){assert.fail('provider called');}}), /Dossier text required/);
  }
});
