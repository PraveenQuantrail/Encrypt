const forge = require('node-forge');
const fs = require('fs');
forge.options.usePureJavaScript = true;


let rsa = forge.pki.rsa;

const PUBLIC_KEY_PATH = './keys/public.pem';
const PRIVATE_KEY_PATH = './keys/private.pem';


function CreatingPEMFiles() {
    rsa.generateKeyPair({ bits: 4096, workers: -1 }, function (err, keypair) {
        if (err) {
            console.error("Key generation failed:", err);
            return;
        }
        // Convert to PEM format for storage
        const publicKeyPem = forge.pki.publicKeyToPem(keypair.publicKey);
        const privateKeyPem = forge.pki.privateKeyToPem(keypair.privateKey);

        // inserting the key to files
        fs.writeFileSync(PUBLIC_KEY_PATH, publicKeyPem);
        fs.writeFileSync(PRIVATE_KEY_PATH, privateKeyPem)

        console.log('SUCCESSFULLY PEM CREATED')
    });
}


function encryptDataRSA(data) {
    if (!data) {
        throw new Error('Data should not be empty!');
    }
    const pemKey = fs.readFileSync(PUBLIC_KEY_PATH)

    if (!pemKey) {
        throw new Error('Public pem file is empty! create and start the encypt')
    }

    const publicKey = forge?.pki?.publicKeyFromPem(pemKey);
    const encrypted = publicKey.encrypt(data, 'RSA-OAEP', {
        md: forge.md.sha256.create(),
        mgf1: {
            md: forge.md.sha256.create()
        }
    });
    const encryptedBase64 = forge.util.encode64(encrypted);

    return encryptedBase64;
}


function decryptDataRSA(encryptDataBytes) {
    if (!encryptDataBytes) {
        throw new Error('Encrypt Bytes data is empty!');

    }

    const pemKey = fs?.readFileSync(PRIVATE_KEY_PATH);
    if (!pemKey) {
        throw new Error('Private pem file is empty! create and start the decrypt')
    }

    const privateKey = forge?.pki?.privateKeyFromPem(pemKey);

    const encryptDataBytesData = forge.util.decode64(encryptDataBytes);
    const decrypted = privateKey.decrypt(encryptDataBytesData, 'RSA-OAEP', {
        md: forge.md.sha256.create(),
        mgf1: {
            md: forge.md.sha256.create()
        }


    });
    return decrypted
}


module.exports = {encryptDataRSA,decryptDataRSA}