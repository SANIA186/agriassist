import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Mic, MicOff } from 'lucide-react-native';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  placeholder?: string;
}

export default function VoiceInput({ onTranscript, placeholder = "Tap to speak" }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      const mockTranscript = "मेरी मिट्टी दोमट है और मैं गेहूं उगाना चाहता हूं";
      setTranscript(mockTranscript);
      onTranscript(mockTranscript);
      setIsListening(false);
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.voiceButton, isListening && styles.listening]}
        onPress={isListening ? stopListening : startListening}
      >
        {isListening ? (
          <MicOff size={24} color="#ef4444" />
        ) : (
          <Mic size={24} color="#22c55e" />
        )}
        <Text style={[styles.buttonText, isListening && styles.listeningText]}>
          {isListening ? 'Listening...' : placeholder}
        </Text>
      </TouchableOpacity>
      
      {transcript && !isListening && (
        <View style={styles.transcriptContainer}>
          <Text style={styles.transcriptText}>"{transcript}"</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  listening: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  buttonText: {
    fontSize: 16,
    color: '#22c55e',
    fontWeight: '500',
  },
  listeningText: {
    color: '#ef4444',
  },
  transcriptContainer: {
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e',
  },
  transcriptText: {
    fontSize: 14,
    color: '#166534',
    fontStyle: 'italic',
  },
});