import { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import {
  TextInput,
  Button,
  ActivityIndicator,
  Switch,
} from 'react-native-paper';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

function App() {
  const schema = z.object({
    passLength: z.coerce.number().min(8).max(32),
    lowercase: z.boolean().default(true),
    uppercase: z.boolean().default(false),
    number: z.boolean().default(false),
    specialcharacter: z.boolean().default(false),
  });

  type FormData = z.infer<typeof schema>;

  const [password, setpassword] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      lowercase: true,
      uppercase: false,
      number: false,
      specialcharacter: false,
    },
  });

  const generatePassword = (data: FormData) => {
    let charSet = '';
    if (data.lowercase) {
      charSet += 'abcdefghijklmnopqrstuvwxyz';
    }
    if (data.uppercase) {
      charSet += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }
    if (data.number) {
      charSet += '0123456789';
    }
    if (data.specialcharacter) {
      charSet += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    }
    if (charSet === '') {
      setpassword('Please select at least one option!');
      return; // Stop the function here
    }

    let result = '';

    for (let i = 0; i < data.passLength; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      result += charSet[randomIndex];
    }
    setpassword(result);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text style={{fontSize:35, alignSelf:"center", fontWeight:"bold", marginVertical:20}}>Password Generator</Text>

        <Controller
          control={control}
          name="passLength"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ padding: 30 }}>
              <TextInput
                label="Password Length"
                keyboardType="numeric"
                placeholder="Between 8 - 32"
                mode="outlined"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value ? String(value) : ''}
              />
              {errors.passLength && (
                <Text style={{ fontSize: 16, padding: 6, color: '#b22222' }}>
                  {errors.passLength.message}
                </Text>
              )}
            </View>
          )}
        />
        <View style={{ flexDirection: 'column', padding: 30 }}>
          <Controller
            control={control}
            name="lowercase"
            render={({ field: { onChange, value } }) => (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginVertical: 15,
                }}
              >
                <Text>Lowercase</Text>
                <Switch onValueChange={() => onChange(!value)} value={value} />
              </View>
            )}
          />
          <Controller
            control={control}
            name="uppercase"
            render={({ field: { onChange, value } }) => (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginVertical: 15,
                }}
              >
                <Text>Uppercase</Text>
                <Switch onValueChange={() => onChange(!value)} value={value} />
              </View>
            )}
          />
          <Controller
            control={control}
            name="number"
            render={({ field: { onChange, value } }) => (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginVertical: 15,
                }}
              >
                <Text>Number</Text>
                <Switch onValueChange={() => onChange(!value)} value={value} />
              </View>
            )}
          />
          <Controller
            control={control}
            name="specialcharacter"
            render={({ field: { onChange, value } }) => (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginVertical: 15,
                }}
              >
                <Text>Specialcharacter</Text>
                <Switch onValueChange={() => onChange(!value)} value={value} />
              </View>
            )}
          />
        </View>

        <Button
          style={{
            marginHorizontal: 30,
          }}
          onPress={handleSubmit(generatePassword)}
          mode="contained"
        >
          Genarate
        </Button>
        {isSubmitting && <ActivityIndicator />}

        {password ? (
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text selectable style={{ fontSize: 18, fontWeight: 'bold' }}>
              {password}
            </Text>
          </View>
        ) : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
