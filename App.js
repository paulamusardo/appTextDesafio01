import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    // View 1: Fundo da tela (Background)
    <View style={{ flex: 1, padding: 20, backgroundColor: '#2f4f4f', justifyContent: 'space-around' }}>

      {/* View 2: Borda arredondada sólida */}
      <View style={{ backgroundColor: '#e0f7fa', borderWidth: 3, borderColor: '#006064', borderRadius: 15, padding: 15 }}>
        {/* Text principal englobando tudo */}
        <Text style={{ fontSize: 18, color: '#000', textAlign: 'left' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 24, color: '#00838f' }}>Radar Milhas{'\n'}</Text>
          O aplicativo perfeito para encontrar as{'\n'}
          <Text style={{ fontStyle: 'italic' }}>melhores oportunidades de passagens.</Text>{'\n'}
          <Text style={{ textDecorationLine: 'underline' }}>Monitore, planeje e viaje muito mais!</Text>
        </Text>
      </View>

      {/* View 3: Borda tracejada (estilo do professor com fontes diferentes) */}
      <View style={{ backgroundColor: '#f3e5f5', borderWidth: 3, borderColor: '#4a148c', borderStyle: 'dashed', padding: 15 }}>
         <Text style={{ fontSize: 20, color: '#333', textAlign: 'center' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 26, color: '#6a1b9a' }}>Come Back Home{'\n'}</Text>
          Uma música que marca presença{'\n'}
          <Text style={{ fontStyle: 'italic', color: '#8e24aa' }}>em um filme inesquecível.{'\n'}</Text>
          <Text style={{ fontWeight: 'bold' }}>Continência ao Amor.</Text>
        </Text>
      </View>

      {/* View 4: Borda de baixo mais grossa e texto alinhado à direita */}
      <View style={{ backgroundColor: '#fff3e0', borderBottomWidth: 8, borderTopWidth: 1, borderColor: '#e65100', padding: 15 }}>
        <Text style={{ fontSize: 18, color: '#424242', textAlign: 'right' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 24, color: '#ef6c00' }}>Sextou com Modão{'\n'}</Text>
          Aquele sertanejo no volume máximo{'\n'}
          <Text style={{ letterSpacing: 2 }}>pra alegrar a alma e o coração!</Text>{'\n'}
          <Text style={{ fontWeight: 'bold' }}>Prepara o fone de ouvido.</Text>
        </Text>
      </View>

    </View>
  );
}
