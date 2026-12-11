import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';

// ==========================================
// 1. Types des données
// ==========================================

type Categorie = 'Cours' | 'Transport' | 'Vie';

type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

// ==========================================
// 2. Données initiales
// ==========================================

const depensesInitiales: Depense[] = [
  { id: 1, libelle: 'Cahier', montant: 35, categorie: 'Cours', validee: true },
  { id: 2, libelle: 'Transport', montant: 20, categorie: 'Transport', validee: false },
  { id: 3, libelle: 'Livre', montant: 120, categorie: 'Cours', validee: true },
  { id: 4, libelle: 'Café', montant: 15, categorie: 'Vie', validee: false },
];

const BUDGET_INITIAL = 200;

// ==========================================
// 3. Composant principal
// ==========================================

export default function App() {
  // Liste des dépenses
  const [depenses, setDepenses] = useState<Depense[]>(depensesInitiales);

  // Champs du formulaire
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');

  // Mode du formulaire : ajout ou modification
  const [idEnEdition, setIdEnEdition] = useState<number | null>(null);

  // Filtre actif
  const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');

  // Message de validation / erreur
  const [message, setMessage] = useState('');

  // ==========================================
  // 4. Statistiques
  // À FAIRE : calculer les statistiques à partir de depenses
  // ==========================================

  const total = 0; // À FAIRE
  const totalValide = 0; // À FAIRE
  const totalEnAttente = 0; // À FAIRE
  const budgetRestant = BUDGET_INITIAL - total; // À FAIRE

  // ==========================================
  // 5. Validation du formulaire
  // À FAIRE :
  // - vérifier que le libellé n'est pas vide
  // - accepter 12.5 et 12,5
  // - refuser montant vide, nul, négatif ou non numérique
  // - refuser plus de 2 chiffres après la virgule
  // ==========================================

  const validerFormulaire = (): boolean => {
    // Écrire ici les règles de validation
    return false; // À MODIFIER
  };

  // ==========================================
  // 6. Ajouter ou modifier une dépense
  // À FAIRE :
  // - si idEnEdition === null : ajouter une dépense
  // - sinon : modifier la dépense correspondante
  // - après succès : réinitialiser le formulaire
  // ==========================================

  const enregistrerDepense = () => {
    // Écrire ici la logique d'ajout et de modification
  };

  // ==========================================
  // 7. Changer le statut d'une dépense
  // À FAIRE : utiliser map() sans modifier directement le tableau
  // ==========================================

  const changerStatut = (id: number) => {
    // Écrire ici la logique Valider / Remettre en attente
  };

  // ==========================================
  // 8. Supprimer une dépense
  // À FAIRE : utiliser filter()
  // Penser au cas où la dépense supprimée est en cours d'édition
  // ==========================================

  const supprimerDepense = (id: number) => {
    // Écrire ici la logique de suppression
  };

  // ==========================================
  // 9. Préparer la modification
  // À FAIRE : remplir les champs avec les valeurs de la dépense
  // ==========================================

  const preparerModification = (depense: Depense) => {
    // Écrire ici la logique de préparation du formulaire
  };

  const annulerModification = () => {
    // À FAIRE : quitter le mode édition et vider les champs
  };

  // ==========================================
  // 10. Filtrer la liste affichée
  // À FAIRE : les statistiques doivent rester calculées
  // sur toutes les dépenses, pas uniquement la liste filtrée.
  // ==========================================

  const depensesAffichees = depenses; // À MODIFIER avec filter()

  // ==========================================
  // 11. Interface utilisateur
  // ==========================================

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusBudget</Text>
      <Text style={styles.subtitle}>Mes dépenses étudiantes</Text>

      <View style={styles.stats}>
        <Text>Nombre de dépenses : {depenses.length}</Text>
        <Text>Total : {total} MAD</Text>
        <Text>Montant validé : {totalValide} MAD</Text>
        <Text>Montant en attente : {totalEnAttente} MAD</Text>
        <Text>
          {budgetRestant >= 0
            ? `Budget restant : ${budgetRestant} MAD`
            : `Budget dépassé de ${Math.abs(budgetRestant)} MAD`}
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Libellé"
        value={libelle}
        onChangeText={setLibelle}
      />

      <TextInput
        style={styles.input}
        placeholder="Montant (MAD)"
        value={montant}
        onChangeText={setMontant}
        keyboardType="decimal-pad"
      />

      <Text style={styles.sectionLabel}>Catégorie</Text>
      <View style={styles.row}>
        {(['Cours', 'Transport', 'Vie'] as Categorie[]).map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              categorie === item && styles.selectedButton,
            ]}
            onPress={() => setCategorie(item)}
          >
            <Text style={styles.buttonText}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {message !== '' && <Text style={styles.error}>{message}</Text>}

      <Pressable style={styles.mainButton} onPress={enregistrerDepense}>
        <Text style={styles.buttonText}>
          {idEnEdition === null ? 'Ajouter' : 'Enregistrer'}
        </Text>
      </Pressable>

      {idEnEdition !== null && (
        <Pressable style={styles.cancelButton} onPress={annulerModification}>
          <Text>Annuler</Text>
        </Pressable>
      )}

      <View style={styles.row}>
        <Pressable
          style={styles.filterButton}
          onPress={() => setFiltre('Toutes')}
        >
          <Text>Toutes</Text>
        </Pressable>
        <Pressable
          style={styles.filterButton}
          onPress={() => setFiltre('En attente')}
        >
          <Text>En attente</Text>
        </Pressable>
      </View>

      <FlatList
        data={depensesAffichees}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text>Aucune dépense à afficher.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.expenseTitle}>
              {item.libelle} : {item.montant} MAD
            </Text>
            <Text>
              {item.categorie} | {item.validee ? 'Validée' : 'En attente'}
            </Text>

            <View style={styles.row}>
              <Pressable onPress={() => changerStatut(item.id)}>
                <Text style={styles.action}>Valider / En attente</Text>
              </Pressable>
              <Pressable onPress={() => preparerModification(item)}>
                <Text style={styles.action}>Modifier</Text>
              </Pressable>
              <Pressable onPress={() => supprimerDepense(item.id)}>
                <Text style={styles.deleteAction}>Supprimer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// ==========================================
// 12. Styles
// ==========================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 55,
    backgroundColor: '#F4F7FC',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#123B78',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 15,
    color: '#555',
  },
  stats: {
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#E2EBF8',
    borderRadius: 10,
    gap: 5,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  sectionLabel: {
    marginBottom: 6,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  categoryButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#AFC5E5',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#2456A6',
  },
  mainButton: {
    backgroundColor: '#123B78',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  cancelButton: {
    padding: 10,
    alignItems: 'center',
    marginBottom: 8,
  },
  filterButton: {
    flex: 1,
    padding: 10,
    backgroundColor: '#DCE6F4',
    borderRadius: 8,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D5DFEC',
  },
  expenseTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#173E76',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  action: {
    color: '#2456A6',
    fontWeight: '600',
    fontSize: 12,
  },
  deleteAction: {
    color: '#B42318',
    fontWeight: '600',
    fontSize: 12,
  },
  error: {
    color: '#B42318',
    marginBottom: 8,
  },
});
