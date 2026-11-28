import React, {useState} from 'react';
import {View, Text, Button, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Add = ({navigation}) => {
    const [letter, setLetter] = useState('');
    const [type, setType] = useState('Vowels');

    return (
        <View style={{marginTop: 30}}>
            <Text>Letter: </Text>
            <TextInput maxLength={1}
                       style={{borderWidth: 1, borderColor: 'gray'}}
                           onChangeText={(text) => setLetter(text)}
                           />
            <Picker selectedValue={type} onValueChange={(text) => setType(text)}>
                <Picker.Item label='Vowels' value='Vowels' />
                <Picker.Item label='Consonants' value='Consonants' />
            </Picker>
            <Button title="Add" onPress={() => {
                let item = {key:letter};
                let indexnum = 1;
                if (type == "Vowels") {
                    indexnum = 0;
                }
                for (let section of datasource) {
                    for (let existingItem of section.data) {
                        if (existingItem.key === letter) {
                            alert('This letter is already in the list.');
                            return;
                        }
                    }
                }
                datasource[indexnum].data.push(item);
                navigation.navigate("Home");
            }} />
        </View>
    );
};

export default Add;