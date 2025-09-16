import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert } from 'react-native';
import { supabase } from '../services/supabase';

export default function TasksScreen({ user }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });
    setLoading(false);
    if (error) return Alert.alert('Error fetching tasks', error.message);
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return Alert.alert('Validation', 'Please enter a task title');
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    const { error } = await supabase.from('tasks').insert([{ user_id: userId, task_title: title }]);
    if (error) return Alert.alert('Insert error', error.message);
    setTitle('');
    fetchTasks();
  };

  const toggleComplete = async (item) => {
    const { error } = await supabase.from('tasks').update({ completed: !item.completed }).eq('id', item.id);
    if (error) return Alert.alert('Update error', error.message);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) return Alert.alert('Delete error', error.message);
    fetchTasks();
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={{flex:1, padding:16}}>
      <Text>Signed in as: {user.email}</Text>
      <Button title="Sign Out" onPress={signOut} />
      <View style={{flexDirection:'row', marginTop:12}}>
        <TextInput value={title} onChangeText={setTitle} placeholder="New task" style={{flex:1,borderWidth:1,padding:8}} />
        <Button title="Add" onPress={addTask} />
      </View>

      <FlatList
        style={{marginTop:16}}
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <View style={{padding:12,borderBottomWidth:1,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
            <TouchableOpacity onPress={() => toggleComplete(item)} style={{flex:1}}>
              <Text style={{textDecorationLine: item.completed ? 'line-through' : 'none'}}>{item.task_title}</Text>
              <Text style={{fontSize:12,color:'#666'}}>{new Date(item.created_at).toLocaleString()}</Text>
            </TouchableOpacity>
            <Button title="Delete" color="red" onPress={() => deleteTask(item.id)} />
          </View>
        )}
      />
    </View>
  );
}
