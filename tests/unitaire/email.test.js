const {verifyEmail} = require('../../app');

describe('Function verifyEmail', () => {
    it("Doit retourner '@'", () => {
        expect(verifyEmail('osm@osm.com')).toBe(true)
    }) 
    it("Doit retourner 'false'", () => {
        expect(verifyEmail('osmosm.com')).toBe(false)
    })
})



