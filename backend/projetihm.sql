-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mer. 12 juin 2024 à 13:45
-- Version du serveur : 10.4.22-MariaDB
-- Version de PHP : 8.1.2

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `projetihm`
--

-- --------------------------------------------------------

--
-- Structure de la table `allcategories`
--

CREATE TABLE `allcategories` (
  `id` int(10) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `categorie` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `allcategories`
--

INSERT INTO `allcategories` (`id`, `createdAt`, `updatedAt`, `categorie`) VALUES
(2, '2024-03-18 21:42:34', '2024-03-18 21:42:34', 'suuuuuuu'),
(4, '2024-03-18 21:43:30', '2024-03-18 21:43:30', 'jon');

-- --------------------------------------------------------

--
-- Structure de la table `allproducts`
--

CREATE TABLE `allproducts` (
  `id_product` int(10) NOT NULL,
  `nom` varchar(30) NOT NULL,
  `description` varchar(30) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `prix` int(20) NOT NULL,
  `fk_categorie` int(10) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Structure de la table `table_admins`
--

CREATE TABLE `table_admins` (
  `id_admin` int(11) NOT NULL,
  `nom_admin` varchar(255) NOT NULL,
  `mdp` varchar(255) NOT NULL,
  `design` varchar(255) DEFAULT NULL,
  `dernier` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_admins`
--

INSERT INTO `table_admins` (`id_admin`, `nom_admin`, `mdp`, `design`, `dernier`, `createdAt`, `updatedAt`) VALUES
(3, 'admin', '$2a$10$T1ShvFcnLExXJunIwNU1COjNljs.D6.JUTaAtkLLJWm47X9HsgHy2', 'Cuisinier', 'Le Lundi, 16:23:19 en 2024', '2024-04-17 11:41:49', '2024-06-10 12:23:19');

-- --------------------------------------------------------

--
-- Structure de la table `table_categories`
--

CREATE TABLE `table_categories` (
  `id` int(10) NOT NULL,
  `categorie` varchar(20) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_categories`
--

INSERT INTO `table_categories` (`id`, `categorie`, `createdAt`, `updatedAt`) VALUES
(9, 'Boisson', '2024-04-15 20:39:58', '2024-04-15 20:39:58'),
(14, 'Pizza', '2024-06-04 15:34:43', '2024-06-04 15:34:43'),
(15, 'Snack', '2024-06-10 13:30:33', '2024-06-10 13:30:33');

-- --------------------------------------------------------

--
-- Structure de la table `table_clients`
--

CREATE TABLE `table_clients` (
  `id_client` int(11) NOT NULL,
  `nom_client` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mdp_client` varchar(255) NOT NULL,
  `derniere_connexion` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_clients`
--

INSERT INTO `table_clients` (`id_client`, `nom_client`, `email`, `mdp_client`, `derniere_connexion`, `createdAt`, `updatedAt`) VALUES
(1, 'Jonathay', '', '$2a$10$qJqpIAaU03lf5EVpB2Q2fuSYs6GvcxXKxq9WsCYiTSwtr/uaVKZDq', NULL, '2024-06-03 17:46:58', '2024-06-03 17:53:25'),
(2, 'Jean', 'jona.randrianaivoson@gmail.com', '$2a$10$CQtX7zV4lk.Cp0sIQq9wa.FnBtVU9200WZS/u0cDb.yQ4TRxNtAVO', NULL, '2024-06-05 16:47:46', '2024-06-05 16:47:46'),
(3, 'nom', 'anja.tsiferana@gmail.com', '$2a$10$SA8D9L15Iu7IkQPPCePQQecO5S1ONJUhxnWt5SzPnBoycnWlorVDy', NULL, '2024-06-05 18:30:27', '2024-06-05 18:30:27'),
(4, 'koto', 'koto@gmail.com', '$2a$10$9qGYpwWtYzje4BUWjRkUoO3zZxAKZ4eTihm8kvHXX1R72HnmA.EGi', NULL, '2024-06-08 15:10:01', '2024-06-08 15:10:01'),
(5, 'qwerty', 'qwerty@gmail.com', '$2a$10$/QHg6EVLwcdo6JoMIRnATeOP8A5.oZXmLJCAzkj9HJ9vw870n/7NS', NULL, '2024-06-10 11:11:46', '2024-06-10 11:11:46');

-- --------------------------------------------------------

--
-- Structure de la table `table_commands`
--

CREATE TABLE `table_commands` (
  `id_command` int(10) NOT NULL,
  `idnourriture` int(10) DEFAULT NULL,
  `idclient` int(10) DEFAULT NULL,
  `idtable` int(10) DEFAULT NULL,
  `quantite` int(10) DEFAULT NULL,
  `total` int(15) DEFAULT NULL,
  `date` varchar(255) DEFAULT NULL,
  `statut` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `dateLivraison` varchar(255) DEFAULT NULL,
  `heureLivraison` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `modePayement` varchar(255) DEFAULT NULL,
  `adress` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_commands`
--

INSERT INTO `table_commands` (`id_command`, `idnourriture`, `idclient`, `idtable`, `quantite`, `total`, `date`, `statut`, `type`, `createdAt`, `updatedAt`, `dateLivraison`, `heureLivraison`, `phone`, `email`, `modePayement`, `adress`) VALUES
(243, 58, 5, NULL, 5, 15000, NULL, NULL, 'livré à domicile', '2024-06-10 14:30:47', '2024-06-10 14:30:47', 'demain', '9h-10h', NULL, NULL, NULL, NULL),
(244, 60, NULL, 54, 1, 2000, 'Lundi 18:31:38', '1', 'place', '2024-06-10 14:31:38', '2024-06-10 14:31:54', NULL, NULL, NULL, NULL, NULL, NULL),
(246, 59, NULL, 54, 1, 10000, 'Lundi 18:31:44', '1', 'place', '2024-06-10 14:31:44', '2024-06-10 14:32:05', NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `table_products`
--

CREATE TABLE `table_products` (
  `id_product` int(10) NOT NULL,
  `nom` varchar(30) NOT NULL,
  `description` varchar(512) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `prix` int(20) NOT NULL,
  `idcategorie` int(10) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_products`
--

INSERT INTO `table_products` (`id_product`, `nom`, `description`, `image`, `prix`, `idcategorie`, `createdAt`, `updatedAt`) VALUES
(56, 'Jus de fraise', 'Jus', 'Images\\1718015685715.jpg', 2000, 9, '2024-06-10 13:28:47', '2024-06-10 13:34:45'),
(57, 'Pizza au jambon', 'Pizza', 'Images\\1718015403508.jpg', 15000, 14, '2024-06-10 13:30:03', '2024-06-10 13:30:03'),
(58, 'Fritte', 'Frite', 'Images\\1718015463702.jpg', 3000, 15, '2024-06-10 13:31:03', '2024-06-10 13:31:03'),
(59, 'Frite et burger', 'Frrite et burger', 'Images\\1718015542150.jpg', 10000, 15, '2024-06-10 13:32:22', '2024-06-10 13:32:22'),
(60, 'Milkshake', 'Lait', 'Images\\1718015601224.jpg', 2000, 9, '2024-06-10 13:33:21', '2024-06-10 13:33:21'),
(63, 'Pizza au fruit de mer', '10000', 'Images\\1718015654329.jpg', 20000, 14, '2024-06-10 13:34:14', '2024-06-10 13:34:14');

-- --------------------------------------------------------

--
-- Structure de la table `table_table_mangers`
--

CREATE TABLE `table_table_mangers` (
  `id_table_manger` int(10) NOT NULL,
  `type` varchar(30) NOT NULL,
  `nombre_place` int(5) NOT NULL,
  `etat` varchar(255) NOT NULL DEFAULT 'Non prise',
  `nom_client` varchar(255) DEFAULT NULL,
  `numero` varchar(255) DEFAULT NULL,
  `statut` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `table_table_mangers`
--

INSERT INTO `table_table_mangers` (`id_table_manger`, `type`, `nombre_place`, `etat`, `nom_client`, `numero`, `statut`, `createdAt`, `updatedAt`) VALUES
(54, 'familiale', 4, 'Prise', 'Jean', '0342345691', NULL, '2024-04-22 08:13:31', '2024-06-10 14:31:32'),
(56, 'familiale', 10, 'Non prise', NULL, NULL, NULL, '2024-04-22 13:01:05', '2024-06-10 14:13:07'),
(57, 'couple', 2, 'Non prise', NULL, NULL, NULL, '2024-04-22 18:16:18', '2024-06-10 14:13:33');

-- --------------------------------------------------------

--
-- Structure de la table `table_users`
--

CREATE TABLE `table_users` (
  `id` int(11) NOT NULL,
  `nom` varchar(30) NOT NULL,
  `mdp` varchar(50) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nom` varchar(30) NOT NULL,
  `mdp` varchar(255) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `allcategories`
--
ALTER TABLE `allcategories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `allproducts`
--
ALTER TABLE `allproducts`
  ADD PRIMARY KEY (`id_product`),
  ADD KEY `fk_categorie` (`fk_categorie`);

--
-- Index pour la table `table_admins`
--
ALTER TABLE `table_admins`
  ADD PRIMARY KEY (`id_admin`);

--
-- Index pour la table `table_categories`
--
ALTER TABLE `table_categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `table_clients`
--
ALTER TABLE `table_clients`
  ADD PRIMARY KEY (`id_client`);

--
-- Index pour la table `table_commands`
--
ALTER TABLE `table_commands`
  ADD PRIMARY KEY (`id_command`),
  ADD KEY `idnourriture` (`idnourriture`),
  ADD KEY `idclient` (`idclient`),
  ADD KEY `idtable` (`idtable`);

--
-- Index pour la table `table_products`
--
ALTER TABLE `table_products`
  ADD PRIMARY KEY (`id_product`),
  ADD KEY `idcategorie` (`idcategorie`);

--
-- Index pour la table `table_table_mangers`
--
ALTER TABLE `table_table_mangers`
  ADD PRIMARY KEY (`id_table_manger`);

--
-- Index pour la table `table_users`
--
ALTER TABLE `table_users`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `allcategories`
--
ALTER TABLE `allcategories`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `allproducts`
--
ALTER TABLE `allproducts`
  MODIFY `id_product` int(10) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `table_admins`
--
ALTER TABLE `table_admins`
  MODIFY `id_admin` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `table_categories`
--
ALTER TABLE `table_categories`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT pour la table `table_clients`
--
ALTER TABLE `table_clients`
  MODIFY `id_client` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `table_commands`
--
ALTER TABLE `table_commands`
  MODIFY `id_command` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=247;

--
-- AUTO_INCREMENT pour la table `table_products`
--
ALTER TABLE `table_products`
  MODIFY `id_product` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=64;

--
-- AUTO_INCREMENT pour la table `table_table_mangers`
--
ALTER TABLE `table_table_mangers`
  MODIFY `id_table_manger` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=59;

--
-- AUTO_INCREMENT pour la table `table_users`
--
ALTER TABLE `table_users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `allproducts`
--
ALTER TABLE `allproducts`
  ADD CONSTRAINT `allproducts_ibfk_1` FOREIGN KEY (`fk_categorie`) REFERENCES `allcategories` (`id`);

--
-- Contraintes pour la table `table_commands`
--
ALTER TABLE `table_commands`
  ADD CONSTRAINT `table_commands_ibfk_346` FOREIGN KEY (`idnourriture`) REFERENCES `table_products` (`id_product`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `table_commands_ibfk_347` FOREIGN KEY (`idclient`) REFERENCES `table_clients` (`id_client`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `table_commands_ibfk_348` FOREIGN KEY (`idtable`) REFERENCES `table_table_mangers` (`id_table_manger`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `table_products`
--
ALTER TABLE `table_products`
  ADD CONSTRAINT `table_products_ibfk_1` FOREIGN KEY (`idcategorie`) REFERENCES `table_categories` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
