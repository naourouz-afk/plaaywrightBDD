import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';


interface PaymentConfig {

    cardName: string;
    cardNumber: string;
    cvc: string;
    expiryMounth: string;
    expiryYear: string;
}

export interface AppConfig {
    payment: PaymentConfig;
}
// fonction de chargement
function loadConfig(): AppConfig {
    // Construire le chemin vers config .yaml
    const configPath = path.resolve(__dirname, 'config.yaml');

    // lire le fichier yaml
    const fileContent = fs.readFileSync(configPath, 'utf-8');

    // parser le fichier yaml en objet javascript
    const yamlData = yaml.load(fileContent) as any;
    return {
        payment: yamlData.payment
    }

}
export const config = loadConfig();