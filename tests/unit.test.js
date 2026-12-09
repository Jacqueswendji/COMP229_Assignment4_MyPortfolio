import {test} from 'node:test';
import assert from 'node:assert/strict';
import User from '../server/models/user.model.js';
import auth from '../server/controllers/auth.controller.js';
test('User password is hashed and correct password authenticates',()=>{const u=new User({name:'Test',email:'test@example.com',password:'TestPassword123'});assert.notEqual(u.hashed_password,'TestPassword123');assert.equal(u.authenticate('TestPassword123'),true);assert.equal(u.authenticate('wrong'),false);});
test('Invalid email rejected',()=>{const u=new User({name:'Test',email:'invalid',password:'TestPassword123'});assert.ok(u.validateSync()?.errors.email);});
test('Short password rejected',()=>{const u=new User({name:'Test',email:'test@example.com',password:'abc'});assert.ok(u.validateSync());});
test('Default role is user',()=>{assert.equal(new User().role,'user');});
test('Authorization rejects mismatched identities',()=>{let status;auth.hasAuthorization({profile:{_id:'a'},auth:{_id:'b'}},{status(n){status=n;return this},json(){}},()=>assert.fail('Unexpected authorization'));assert.equal(status,403);});
