const request = require('supertest');
const chai = require('chai');

const app = require('../app');

const expect = chai.expect;

describe('Users API pagination testing', () => {

    // test case 1
    it('should return 5 users', async () => {

        const res = await request(app)
            .get('/users?page=1&limit=5');

        expect(res.status).to.equal(200);

        expect(res.body).to.have.property('users');

        expect(res.body.users).to.be.an('array');

        expect(res.body.users.length).to.equal(5);

    });
    // test case 2
    it('should return empty array for invalid page', async() => {
        const res = await request(app)
            .get('/users?page=999&limit=5');
        expect(res.status).to.equal(200);
        expect(res.body.users.length).to.equal(0)
    })

    // test case 3
    it("should return server running at PORT 4000", async()=>{
        const res = await request(app)
            .get('/testing');
        expect(res.status).to.equal(200);
        expect(res.text).to.equal('Hello from the server 4000 🐦‍🔥');
    })
});