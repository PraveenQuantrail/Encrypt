const crypto = require('crypto');
const { ECNRYPTION_METHOD, SECRET_IV, SECRET_KEY } = require('./config/config.env');
const { decryptDataRSA } = require('./RSA.setup');
const fs = require('fs')



const SECRET_IV_PATH = './securekey-ase/SECRET_IV.key';

const SECRET_KEY_PATH = './securekey-ase/SECRET_KEY.key';



function decryptData(encryptedData, key, encryptionIV) {
    const buff = Buffer.from(encryptedData, 'base64')
    const decipher = crypto.createDecipheriv(ECNRYPTION_METHOD, key, encryptionIV)
    return (
        decipher.update(buff.toString('utf8'), 'hex', 'utf8') +
        decipher.final('utf8')
    )
}



function encryptData(data, key, encryptionIV) {
    const cipher = crypto.createCipheriv(ECNRYPTION_METHOD, key, encryptionIV)
    return Buffer.from(
        cipher.update(data, 'utf8', 'hex') + cipher.final('hex')
    ).toString('base64')
}

let userDataOriginal = {
    email:'praveen@quantrail-data.com',
    name:'Praveen kumar',
    phone:'6789098576',
    address:'chennai - quantrail-data'
}


if (ECNRYPTION_METHOD) {

    const secret_iv = fs.readFileSync(SECRET_IV_PATH);
    const secret_key = fs.readFileSync(SECRET_KEY_PATH);

    const decoder = new TextDecoder('utf-8');

    const decryptSECRET_IV = decryptDataRSA(decoder?.decode(secret_iv));
    const decryptSECRET_KEY = decryptDataRSA(decoder?.decode(secret_key));

    const key = crypto
        .createHash('sha512')
        .update(decryptSECRET_KEY)
        .digest('hex')
        .substring(0, 32)
    const encryptionIV = crypto
        .createHash('sha512')
        .update(decryptSECRET_IV)
        .digest('hex')
        .substring(0, 16)

    const original = "praveen@quantrail-data.com"
    const keys = Object?.keys(userDataOriginal);
    let encryptUserData = {}
    keys?.forEach((k)=>{
        encryptUserData[`Encrypt-${k}`] = encryptData(userDataOriginal[k], key, encryptionIV)
    })

    const keysData = Object.keys(encryptUserData);
    const convertedOrin = {}
    keysData?.forEach((k)=>{
        convertedOrin[`Decrypt-${k?.split('-')[1]}`] = decryptData(encryptUserData[k], key, encryptionIV)
    })
 console.log("===================================")

    console.log('Original User Data');
    console.table(userDataOriginal)

    console.log("===================================")

    console.log("Encrypted User Data");

    console.table(encryptUserData);

    console.log("===================================")

    console.log("Decrypted User Data");

    console.table(convertedOrin);

}

else {
    throw new Error('Your need to setup the KEYS!')

}