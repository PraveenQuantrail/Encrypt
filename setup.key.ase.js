const fs = require('fs');
const {encryptDataRSA} = require('./RSA.setup');


const SECRET_IV_PATH = './securekey-ase/SECRET_IV.key';

const SECRET_KEY_PATH = './securekey-ase/SECRET_KEY.key';



function CreatingRSAEncrytpForASE(SECRET_IV,SECRET_KEY) {
    try {
        if (!SECRET_IV || !SECRET_KEY) {
            throw new Error('Provide both secret_iv key and secret key for ASE');
        }
        const convertSecret_IV = encryptDataRSA(SECRET_IV);
        const convertSecret_KEY = encryptDataRSA(SECRET_KEY);


        fs.writeFileSync(SECRET_IV_PATH,convertSecret_IV);
        fs.writeFileSync(SECRET_KEY_PATH,convertSecret_KEY);
    
        console.log('SUCCESSFULLY CREATED SECET KEYS!')
    }

    catch(err) {
        console.error(`Error on creating file for ASE secret keys`,err);
    }
}

CreatingRSAEncrytpForASE('cool0012345566','quantrail-data');

